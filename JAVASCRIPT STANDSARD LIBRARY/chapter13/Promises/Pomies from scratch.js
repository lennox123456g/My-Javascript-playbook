//we use the promise() constructor 
//this is because we don  ot want to use already existibg 
//promise returning functions 
//the constructor takes the function as 
// the only  argument  and the function should be written in a way 
//to accept two poarameters resolve and  reject 
//when the function is called ,the promise constructor returns the newly 
//cretaed promise 


// That function should perform
// some asynchronous operation and then call the resolve function to
// resolve or fulfill the returned Promise or call the reject function to
//reject the returned Promise. Your function does not have to be
// asynchronous: it can call resolve or reject synchronously, but the
// Promise will still be resolved, fulfilled, or rejected asynchronously if
// you do this


//Example of the promised based await 
function wait(duration){
    //create and return a new promise 
    return new Promise((resolve, reject) =>{
        //These control the promise 
        if (duration < 0){
            reject(new Error(" Time Travel not yet implemented "));
        }
        //otherwise, wait asynchronously and then resolve the promise 
        //setTimeout will invoke resolve with no arguments
        //which means that the promise  will fullfill with the undefined value  
        setTimeout(resolve,duration);
    });

}


// Note that the pair of functions that you use to control the fate of a
// Promise created with the Promise() constructor are named
// resolve() and reject(), not fulfill() and reject(). If
// you pass a Promise to resolve(), the returned Promise will resolve
// to that new Promise. Often, however, you will pass a non-Promise
//value, which fulfills the returned Promise with that value.



//IN  NODE  there is no fetch API
//This another example of using the Promise()
// constructor. This one implements our getJSON() function for use in
// Node, where the fetch() API is not built in. Remember that we
// started this chapter with a discussion of asynchronous callbacks and
// events. This example uses both callbacks and event handlers and is a
// good demonstration, therefore, of how we can implement Promise
//based APIs on top of other styles of asynchronous programming.//

const http = require("http");
function getJSON(url){
    //create and return a promise 
    return new Promise((resolve,reject) =>{
        //start an HTTP GET request for the specified url
        request = http.get(url, response =>{
            //called when response starts 
            //reject the promise if HTTP status is wrong 
            if (response.statusCode !==200){
                reject(new Error(`HTTP status 
${response.statusCode}`));
                response.resume(); ///s we dont leak memory 
            }
            //and reject if the response headers are wrong 
            else if (response.headers["content-type"] !== "application/json" )  {
                reject(new  Error("Invalid content-type"));
                response.resume();   //dont leak memory 
            }
            else{
                //otherwise ,register events to read the body of the response
                let body = "";
                response.setEncoding("utf-8");
                response.on("data", chunk => {
                    body += chunk;
                });
                response.on("end", () =>{
                    //when the response body is complete ,try to parse it 
                    try{
                        let parsed = JSON.parse(body);
                        //if it is parsed successfuly,fulfill the promise
                        resolve(parsed);
                    } catch(e){
                        //if parsing failed ,reject the promise 
                        reject(e)
                    }
                }); 
            }     
        });
        //we also reject the promise if the request fails before we
        //even get a response(suh as when the network is down)
        request.on("error", error => {
            reject(error);
        })
    })
}

//Promises in sequence 
//Promise.all() makes it easy to run an arbitrary number of
// Promises in parallel. And Promise chains make it easy to express a
// sequence of a fixed number of Promises. Running an arbitrary number
// of Promises in sequence is trickier, however. Suppose, for example,
// that you have an array of URLs to fetch, but that to avoid overloading
// your network, you want to fetch them one at a time. If the array is of
// arbitrary length and unknown content, you can’t write out a Promise
//chain in advance, so you need to build one dynamically, with code like
// this:

function fetchSequentially(urls){
    //we will stire the url bodies here as we fetch them 
    const bodies = [];

    //here is the promise returning function that fetches them 
    function fetchOne(url){
        return fetch(url)
        .then(response => response.text())
        .then(body =>{
            //we save the body to the array, and we are puposely
            //ommiting the return value here (retutrning undefined)
            bodies.push(body);
        })   
    }
    //start with a promise that will fulfill right 
    //away with a value undefined 
    let p = Promise.resolve(undefined);
    //now loop through the desired urls ,building a promise chain 
    //of arbitrary length,fetching one URL at each stage of the chain 
    for (url of urls){
        p = p.then(()=> fetchOne(url));
    }
    //when the last promise in that chain is fullfiled 
    //then the bodies arra is ready .so lets 
    //return a promise for that bodies array.
    //Note that we dont include any error handlers 
    //we want to allow errors to propagate to the caller 
    return p.then(() => bodies);
}

//With this fetchSequentially() function defined, we could fetch
// the URLs one at a time with code much like the fetch-in-parallel code
// we used earlier to demonstrate Promise.all():
fetchSequentially(urls)
 .then(bodies => { /* do something with the array of strings */ })
 .catch(e => console.error(e));

//  The fetchSequentially() function starts by creating a Promise
// that will fulfill immediately after it returns. It then builds a long, linear
// Promise chain off of that initial Promise and returns the last Promise in
// the chain. It is like setting up a row of dominoes and then knocking the
// first one over.
// There is another (possibly more elegant) approach that we can take.
// Rather than creating the Promises in advance, we can have the callback
// for each Promise create and return the next Promise. That is, instead of
// creating and chaining a bunch of Promises, we instead create Promises
// that resolve to other Promises. Rather than creating a domino-like
// chain of Promises, we are instead creating a sequence of Promises
// nested one inside the other like a set of matryoshka dolls. With this
// approach, our code can return the first (outermost) Promise, knowing
// that it will eventually fulfill (or reject!) to the same value that the last
// (innermost) Promise in the sequence does. The
// promiseSequence() function that follows is written to be generic
// and is not specific to URL fetching. It is here at the end of our
// discussion of Promises because it is complicated. If you’ve read this
// chapter carefully, however, I hope you’ll be able to understand how it
// works. In particular, note that the nested function inside
//promiseSequence() appears to call itself recursively, but because
// the “recursive” call is through a then() method, there is not actually
// any traditional recursion happening:

 function promiseSequence(inputs, promiseMaker) {
    // Make a private copy of the array that we can modify
    inputs = [...inputs];
    // Here's the function that we'll use as a Promise callback
    // This is the pseudorecursive magic that makes this all work.
    function handleNextInput(outputs) {
        if (inputs.length === 0) {
            // If there are no more inputs left, then return the array
            // of outputs, finally fulfilling this Promise and all the
            // previous resolved-but-not-fulfilled Promises.
            return outputs;
        } else {
            // If there are still input values to process, then we'll
            // return a Promise object, resolving the current Promise
            // with the future value from a new Promise.
            let nextInput = inputs.shift(); // Get the next input value,
            return promiseMaker(nextInput)  // compute the next output value,
                // Then create a new outputs array with the new output value
                .then(output => outputs.concat(output))
                // Then "recurse", passing the new, longer, outputs array
                .then(handleNextInput);
        }
    }
    // Start with a Promise that fulfills to an empty array 
    // and use
    // the function above as its callback.
    return Promise.resolve([]).then(handleNextInput);
 }


// This promiseSequence() function is intentionally generic. We
// can use it to fetch URLs with code like this:
// Given a URL, return a Promise that fulfills to the URL body text
function fetchBody(url) { return fetch(url).then(r => r.text()); }
 // Use it to sequentially fetch a bunch of URL bodies
promiseSequence(urls, fetchBody)
    .then(bodies => { /* do something with the array of strings */ })
    .catch(console.error)