//Promise.all() functio can help us to execute
//many asynchronous operations in parallel
//It takes an arry of promise objects and returns a promise 
//if the inputs are fullfilled the promise is fullfilled with the value of the  fullfillet valus and if the 
//inputis rejected ,the promise is also rejected 

//Example fetching text content of multiple urls

//we tart with any array of urls 
const urls = [/* zero or any urls here */]
//And convert it to an array of promise objects 
promises = urls.map(url => fetch(url).then(r => r.text()));
//Now get a promise to run all those promises in parallel 
Promise.all(promises)
    .then(bodies =>{
        /*Do something with the array strings  */
    })
    .catch(e => console.error(e));
  
//if  the input array contains a non-promise value ,the value is treated as a value of an already fullfilled promise 
//Promise.all() o rejevs if any of the input values is rejected


//Promise.allSettled , Promise.allSettled() takes an array of input
// Promises and returns a Promise, just like Promise.all() does. But
// Promise.allSettled() never rejects the returned Promise, and it
// does not fulfill that Promise until all of the input Promises have settled

//the status of thes eis either fullfilled or rejected 
 Promise.allSettled([Promise.resolve(1), Promise.reject(2), 
3]).then(results => {
    results[0]  // => { status: "fulfilled", value: 1 }
    results[1]  // => { status: "rejected", reason: 2 }
    results[2]  // => { status: "fulfilled", value: 3 }
 });

//If you only are caring about the first promise 
//you can use promise.race()
//Occasionally, you may want to run a number of Promises at once but
// may only care about the value of the first one to fulfill. In that case,
// you can use Promise.race() instead of Promise.all(). It
// returns a Promise that is fulfilled or rejected when the first of the
// Promises in the input array is fulfilled or rejected. (Or, if there are any
// non-Promise values in the input array, it simply returns the first of
// those.)
