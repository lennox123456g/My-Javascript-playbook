//Like most modern programming languages, JavaScript uses lexical
 //scoping. This means that functions are executed using the variable
 //scope that was in effect when they were defined, not the variable scope
 //that is in effect when they are invoked


 //CLOSURES ARE ANBOUT IMPLEMENTING LOCAL SCOPE 
  let scope = "global scope";     // A global variable     
function checkscope() {
    let scope = "local scope";       // A local variable
    function f() { return scope; }   // Return the value in scope here
    return f();
}
checkscope()                 // => "local scope" 

//This si good but there is a better way to do this 

let uniqueInteger = (function() {  // Define and invoke
    let counter = 0;         // Private state of function below
    return function() { return counter++; };
}());

uniqueInteger()  // => 0
uniqueInteger()  // => 1

//the opening breackets of the function here for defigning the function and invoking it and assigning 
//its return value to that variable

// In order to understand this code, you have to read it carefully. At first
// glance, the first line of code looks like it is assigning a function to the
// variable uniqueInteger. In fact, the code is defining and invoking
// (as hinted by the open parenthesis on the first line) a function, so it is
// the return value of the function that is being assigned to
// uniqueInteger. Now, if we study the body of the function, we see
// that its return value is another function. It is this nested function object
// that gets assigned to uniqueInteger. The nested function has
// access to the variables in its scope and can use the counter variable
// defined in the outer function. Once that outer function returns, no other
// code can see the counter variable: the inner function has exclusive
// access to it.
//Private variables like counter need not be exclusive to a single
// closure: it is perfectly possible for two or more nested functions to be
// defined within the same outer function and share the same scope.



//function ssharing the same local scope 
//Private variables like counter need not be exclusive to a single
// closure: it is perfectly possible for two or more nested functions to be
// defined within the same outer function and share the same scope.
// Consider the following code:
function counter() {
    let n = 0;
    return {
        count: function() { return n++; },
        reset: function() { n = 0; }
 };
}
let c = counter(), d = counter();   // Create two counters
C.count()               // => 0  
d.count()               // => 0  they count independently
c.reset();              // reset() and count() methods share state
c.count()               // => 0: because we reset c         
d.count()               // => 1: d was not reset          


