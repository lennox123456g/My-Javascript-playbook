//ONE NEEEEDS TO TO UNDERSTAND THIS CONCEPT SO BADLY

// While explaining the URL-fetching Promise chain with the list in the
// last section, we talked about promises 1, 2, and 3. But there is actually
// a fourth Promise object involved as well, and this brings us to our
// important discussion of what it means for a Promise to be “resolved.”
// Remember that fetch() returns a Promise object which, when
// fulfilled, passes a Response object to the callback function we register.
// This Response object has .text(), .json(), and other methods to
// request the body of the HTTP response in various forms. But since the
// body may not yet have arrived, these methods must return Promise
// objects. In the example we’ve been studying, “task 2” calls the
// .json() method and returns its value. This is the fourth Promise
// object, and it is the return value of the callback1() function.
// Let’s rewrite the URL-fetching code one more time in a verbose and
// nonidiomatic way that makes the callbacks and promises explicit:


function c1(response){ //call back1 
    let p4 = response.json(); 
    return p4 //returns promise 4
}
function c2(profile){ //callback 2
    displayUserProfile(profile);
}
let p1 = fetch("/api/user/profile"); //promise 1 task 1
let p2 = p1.then(c1)//gets promise and executes call1   // promise 2, task 2
let ps3 = p2.then(c2)  // promise 3, task 3


// In order for Promise chains to work usefully, the output of task 2 must
// become the input to task 3. And in the example we’re considering here,
// the input to task 3 is the body of the URL that was fetched, parsed as a
// JSON object. But, as we’ve just discussed, the return value of callback
// c1 is not a JSON object, but Promise p4 for that JSON object. This
// seems like a contradiction, but it is not: when p1 is fulfilled, c1 is
// invoked, and task 2 begins. And when p2 is fulfilled, c2 is invoked,
// and task 3 begins. But just because task 2 begins when c1 is invoked,
// it does not mean that task 2 must end when c1 returns. Promises are
// about managing asynchronous tasks, after all, and if task 2 is
// asynchronous (which it is, in this case), then that task will not be
// complete by the time the callback returns.

//ANY CALLBACK  c PASSED  to then() RETURNS A promise p which promise attenmpts to invoke c at some later time 
//c the callback computes and returns a value v 
//and when the call back returns v , then p is resolved with the value v which is not a promise 

//p is fullfilled if the value v is not itself a promise  and we are done 
//But if the return value is a promise itself ,then p is RESOLVED BUT NOT YET FULFILLED 

//So p cant settle until v (now the return  value which is  promise as well) settles(a value  and not a promise)

// This is what the “resolved” state of a Promise means:
// the Promise has become associated with, or “locked onto,” another
// Promise. We don’t know yet whether p will be fulfilled or rejected, but
// our callback c no longer has any control over that. p is “resolved” in


// Let’s bring this back to our URL-fetching example. When c1 returns
// p4, p2 is resolved. But being resolved is not the same as being
// fulfilled, so task 3 does not begin yet. When the full body of the HTTP
// response becomes available, then the .json() method can parse it
// and use that parsed value to fulfill p4. When p4 is fulfilled, p2 is
// automatically fulfilled as well, with the same parsed JSON value. At
// this point, the parsed JSON object is passed to c2, and task 3 begins.