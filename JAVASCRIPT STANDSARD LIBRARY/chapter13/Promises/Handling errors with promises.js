//Asynchronpus operations that involve networking always can fail in a number of ways
//and robust code jhas to be written to handle those errors 

//To do this  in promises , we always pass a second function to the then method 

getJSON("/api/user/profile").then(displayUserProfile, 
handleProfileError);


//A promise represnts a future asynchronous computation result that occurs after a the promise object is ceated 
//so promise object  created  -> so now the promise starts representing the the asynchronous computation result 

//means that the  promise objects is returned to use before the result of the computation so gthere would be no way to catch any exceptions 

//in synchronous computations ,when it completes normally ,the result is sent to gthe caller 
//In promised baed asynchronous opertaions ,ther resul is sent to the callback fucntion which is the first
//argument to the then method 

//In snychronous ,an error is thrown to the caller which is still on the stack until there is 
//a ctach clause t handle it 

//But in asynchronous opertaions ,the caller is nolonger on the stack
//so isf anything goes wrong,its not possible to throw an exception to the caller 


//SO to overcome that the promise based asynchronous computations provide a scond function passed to then to handle the errors 
//to which the exception is passed 
//though this this is not required 

//So, in the code above, if
// getJSON() runs normally, it passes its result to
// displayUserProfile(). If there is an error (the user is not
// logged in, the server is down, the user’s internet connection dropped,
// the request timed out, etc.), then getJSON() passes an Error object to
//handleProfileError().

//but since we  might get errors in the callback function as weell.which makes it asynchronou
//even thou the getJSOn was successful 
//so we can make the handleErrofunction handle all errors

//The more idiomatic way to handle errors in this code looks like this:
 getJSON("/api/user/profile").then(displayUserProfile).catch(handleProfileError);

// With this code, a normal result from getJSON() is still passed to
// displayUserProfile(), but any error in getJSON() or in
// displayUserProfile() (including any exceptions thrown by
// displayUserProfile) get passed to
// handleProfileError(). The catch() method is just a
// shorthand for calling then() with a null first argument and the
// specified error handler function as the second argument.
// We’ll have more to say about catch() and this error-handling idiom
// when we discuss Promise chains in the next section.



//PROMISE S TERMINOLOGTY 

//FULFILLED OR REJECTED 
// We say that the promise has been fulfilled if and when the first callback is called. And we say that the Promise
// has been rejected if and when the second callback is called. If a Promise is neither fulfilled nor
// rejected, then it is pending. And once a promise is fulfilled or rejected, we say that it is settled. Note
// that a Promise can never be both fulfilled and rejected. Once a Promise settles, it will never change
// from fulfilled to rejected or vice versa


// Remember how we defined Promises at the start of this section: “a Promise is an object that
// represents the result of an asynchronous operation.” It is important to remember that Promises are not
// just abstract ways registering callbacks to run when some async code finishes—they represent the
// results of that async code. If the async code runs normally (and the Promise is fulfilled), then that
// result is essentially the return value of the code. And if the async code does not complete normally
// (and the Promise is rejected), then the result is an Error object or some other value that the code
// might have thrown if it was not asynchronous. Any Promise that has settled has a value associated
// with it, and that value will not change. If the Promise is fulfilled, then the value is a return value that
// gets passed to any callback functions registered as the first argument of then(). If the Promise is
// rejected, then the value is an error of some sort that is passed to any callback functions registered
// with catch() or as the second argument of then().
// The reason that I want to be precise about Promise terminology is that Promises can also be
// resolved. It is easy to confuse this resolved state with the fulfilled state or with settled state, but it is
// not precisely the same as either. Understanding the resolved state is one of the keys to a deep
// understanding of Promises, and I’ll come back to it after we’ve discussed Promise chains below.


//NOTE 
// I’d like to stress that careful error handling is really important when
// doing asynchronous programming. With synchronous code, if you
// leave out error-handling code, you’ll at least get an exception and a
// stack trace that you can use to figure out what is going wrong. With
// asynchronous code, unhandled exceptions will often go unreported,
// and errors can occur silently, making them much harder to debug. The
// good news is that the .catch() method makes it easy to handle
// errors when working with Promises


//FINALLY is also there 
//to use it i will return to the bookk

// THE CATCH AND FINALLY METHODS
// The .catch() method of a Promise is simply a shorthand way to call
// .then() with null as the first argument and an error-handling
// callback as the second argument. Given any Promise p and a callback
// c, the following two lines are equivalent:
//p.then(null, c);
// p.catch(c);
// The .catch() shorthand is preferred because it is simpler and
// because the name matches the catch clause in a try/catch
// exception-handling statement. As we’ve discussed, normal exceptions
// don’t work with asynchronous code. The .catch() method of
// Promises is an alternative that does work for asynchronous code. When
// something goes wrong in synchronous code, we can speak of an
// exception “bubbling up the call stack” until it finds a catch block.
// With an asynchronous chain of Promises, the comparable metaphor
// might be of an error “trickling down the chain” until it finds a
// .catch() invocation


fetch("/api/user/profile")   //start the HTTP rewquest
    .then(response =>{ //call this when the status and headers are ready
        if(!response.ok){ //if we got a 404 NotFound or similar Error
            return null;  // Maybe user is logged out; return null profile
        }
        //Now check the headers to ensure theat the server sent us JSON
        let type = response.headers.get("content-type");
        if (type !== "application/json"){
            throw new TypeError(`Expected JSON, got 
${type}`);
        }
        //If we get here ,then e got a 2xx status and a JSON content-type
        //so we can confidently return a promise fotr the response body
        //as a response object
        return response.json()
    })
    .then(profile => {//called with a parsed response body or null
        if (profile){
            displayUserProfile(profile);
        }
        else{ //if we got a a 404 error above and returned null,we end up here 
            displayLoggedOutProfilePage();
        }
    })
    .catch( e =>{
        if (e instanceof NetworkError){
            //fetch can fail this way if the network c0onnection is down
            displayErrorMessage("check your internet connectio");
        }
        else if(e instanceof TypeError){
            //This happens if we throw a typeerror above 
            displayErrorMessage("Something is wrong with our server")
        }
        else{
            //This must be siome kind of anticipated eerrorr 
            console.error(e);
        }
    })

//Let’s analyze this code by looking at what happens when things go
// wrong. We’ll use the naming scheme we used before: p1 is the
// Promise returned by the fetch() call. p2 is the Promise returned by
// the first .then() call, and c1 is the callback that we pass to that
// .then() call. p3 is the Promise returned by the second .then()
// call, and c2 is the callback we pass to that call. Finally, c3 is the
// callback that we pass to the .catch() call. (That call returns a
// Promise, but we don’t need to refer to it by name.)
// The first thing that could fail is the fetch() request itself. If the
// network connection is down (or for some other reason an HTTP
// request cannot be made), then Promise p1 will be rejected with a
//NetworkError object. We didn’t pass an error-handling callback
// function as the second argument to the .then() call, so p2 rejects as
// well with the same NetworkError object. (If we had passed an error
// handler to that first .then() call, the error handler would be invoked,
// and if it returned normally, p2 would be resolved and/or fulfilled with
// the return value from that handler.) Without a handler, though, p2 is
// rejected, and then p3 is rejected for the same reason. At this point, the
// c3 error-handling callback is called, and the NetworkError-specific
// code within it runs.
// Another way our code could fail is if our HTTP request returns a 404
// Not Found or another HTTP error. These are valid HTTP responses, so
// the fetch() call does not consider them errors. fetch()
// encapsulates a 404 Not Found in a Response object and fulfills p1 with
// that object, causing c1 to be invoked. Our code in c1 checks the ok
// property of the Response object to detect that it has not received a
// normal HTTP response and handles that case by simply returning
// null. Because this return value is not a Promise, it fulfills p2 right
// away, and c2 is invoked with this value. Our code in c2 explicitly
// checks for and handles falsy values by displaying a different result to
// the user. This is a case where we treat an abnormal condition as a
// nonerror and handle it without actually using an error handler.
// A more serious error occurs in c1 if the we get a normal HTTP
// response code but the Content-Type header is not set appropriately.
// Our code expects a JSON-formatted response, so if the server is
// sending us HTML, XML, or plain text instead, we’re going to have a
// problem. c1 includes code to check the Content-Type header. If the
//header is wrong, it treats this as a nonrecoverable problem and throws a
// TypeError. When a callback passed to .then() (or .catch())
// throws a value, the Promise that was the return value of the .then()
// call is rejected with that thrown value. In this case, the code in c1 that
// raises a TypeError causes p2 to be rejected with that TypeError object.
// Since we did not specify an error handler for p2, p3 will be rejected as
// well. c2 will not be called, and the TypeError will be passed to c3,
// which has code to explicitly check for and handle this type of error.
// There are a couple of things worth noting about this code. First, notice
// that the error object thrown with a regular, synchronous throw
// statement ends up being handled asynchronously with a .catch()
// method invocation in a Promise chain. This should make it clear why
// this shorthand method is preferred over passing a second argument to
// .then(), and also why it is so idiomatic to end Promise chains with a
// .catch() call.
// Before we leave the topic of error handling, I want to point out that,
// although it is idiomatic to end every Promise chain with a .catch()
// to clean up (or at least log) any errors that occurred in the chain, it is
// also perfectly valid to use .catch() elsewhere in a Promise chain. If
// one of the stages in your Promise chain can fail with an error, and if the
// error is some kind of recoverable error that should not stop the rest of
// the chain from running, then you can insert a .catch() call in the
// chain, resulting in code that might look like this:

startAsyncOperation()
  .then(doStageTwo)
  .catch(recoverFromStageTwoError)
 .then(doStageThree)
 .then(doStageFour)
 .catch(logStageThreeAndFourErrors);

// Remember that the callback you pass to .catch() will only be
// invoked if the callback at a previous stage throws an error. If the
// callback returns normally, then the .catch() callback will be
// skipped, and the return value of the previous callback will become the
// input to the next .then() callback. Also remember that .catch()
// callbacks are not just for reporting errors, but for handling and
// recovering from errors. Once an error has been passed to a .catch()
// callback, it stops propagating down the Promise chain. A .catch()
// callback can throw a new error, but if it returns normally, than that
// return value is used to resolve and/or fulfill the associated Promise, and
// the error stops propagating.
// Let’s be concrete about this: in the preceding code example, if either
// startAsyncOperation() or doStageTwo() throws an error,
// then the recoverFromStageTwoError() function will be
// invoked. If recoverFromStageTwoError() returns normally,
// then its return value will be passed to doStageThree() and the
// asynchronous operation continues normally. On the other hand, if
// recoverFromStageTwoError() was unable to recover, it will
// itself throw an error (or it will rethrow the error that it was passed). In
//this case, neither doStageThree() nor doStageFour() will be
// invoked, and the error thrown by
// recoverFromStageTwoError() would be passed to
// logStageThreeAndFourErrors()

//Sometimes, in complex network environments, errors can occur more
// or less at random, and it can be appropriate to handle those errors by
// simply retrying the asynchronous request. Imagine you’ve written a
// Promise-based operation to query a database:
 queryDatabase()
   .then(displayTable)
   .catch(displayDatabaseError);

// Now suppose that transient network load issues are causing this to fail
// about 1% of the time. A simple solution might be to retry the query
// with a .catch() call:
 queryDatabase()
  .catch(e => wait(500).then(queryDatabase))  // On failure, wait and retry
  .then(displayTable)
  .catch(displayDatabaseError);
// If the hypothetical failures are truly random, then adding this one line
// of code should reduce your error rate from 1% to .01%.


//A BIG PROBLEM TO TAKE NOTE OF
// In a Promise chain, the value returned (or thrown) at one stage of the chain becomes the input to the
// next stage of the chain, so it is critical to get this right. In practice, forgetting to return a value from a
// callback function is actually a common source of Promise-related bugs, and this is exacerbated by
// JavaScript’s arrow function shortcut syntax. Consider this line of code that we saw earlier:
   .catch(e => wait(500).then(queryDatabase))

//Recall from 
//Chapter 8 that arrow functions allow a lot of shortcuts. Since there is exactly one
// argument (the error value), we can omit the parentheses. Since the body of the function is a single
// expression, we can omit the curly braces around the function body, and the value of the expression
// becomes the return value of the function. Because of these shortcuts, the preceding code is correct.
// But consider this innocuous-seeming change:
  .catch(e => { wait(500).then(queryDatabase) })
// By adding the curly braces, we no longer get the automatic return. This function now returns
// undefined instead of returning a Promise, which means that the next stage in this Promise chain will
// be invoked with undefined as its input rather than the result of the retried query. It is a subtle error
// that may not be easy to debug.