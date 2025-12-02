//assigned to a variable,
//you can’t refer to a function defined as an expression until it is


// Note that the function name is optional for functions defined as
// expressions, and most of the preceding function expressions we’ve
// shown omit it. A function declaration actually declares a variable and
// assigns a function object to it. A function expression, on the other
// hand, does not declare a variable: it is up to you to assign the newly
// defined function object to a constant or variable if you are going to
// need to refer to it multiple times. It is a good practice to use const
// with function expressions so you don’t accidentally overwrite your
// functions by assigning new values.

//these are jsut lile statements 
//this function expression defines a function that squares its argument 
//thi one has  a no name 
const square = function(x) {return x*x;};//note that w e assign it to a variable

//hee we gave the function invokation a name 
//this is so useful for recursion 
const f = function fact(x) {if (x <= 1) return 1;else
    return x* fact(x-1);
}

//function espressions can also be used as arguments to other functions 
[3,2,1].sort(function(a,b) {return a-b;})//a js the first number and b is the second number 

//function expression sare sometimes defined  and immediately invoked 
let tensquared = (function(x) {return x*x;}(10));


