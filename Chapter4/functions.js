//they have a keyword function folowed by the parameter names  and tehn a block of javascript code 
//this function  returns the square of the value passed to it 
let square = function (x) {return x * x}
//in new js they can use an arrow function

 let o = {x: 1, y: {z: 3}}; // An example object
 let a = [o, 4, [5, 6]];    // An example array that contains the object
o.x                        // => 1: property x of expression o                       
o.y.z                      // => 3: property z of expression o.y
o["x"]                     // => 1: property x of object o
a[1]                       // => 4: element at index 1 of expression a
a[2]["1"]                  //element at index 1 of expression a[2]
a[0].x                     //// => 1: property x of expression a[0]


//Optional chainng  used in ES2020
expression ?. identifier
expression ?.[ expression ]
//these help in avoiding the rteurn of TypeErrors,in return undefined is returned


//Invocation Expression
////An invocation expression is JavaScript’s syntax for calling (or
//executing) a function or method. It starts with a function expression
// that identifies the function to be called. The function expression is
// followed by an open parenthesis, a comma-separated list of zero or
// more argument expressions, and a close parenthesis. Some examples:

f(0)            // f is the function expression; 0 is the argument expression.
Math.max(x,y,z) // Math.max is the function; x, y, and z are the arguments.
a.sort()       // a.sort is the function; there are no arguments.

// In ,method invocations,the object or array that is the subject
// of the property access becomes the value of the this keyword while
// the body of the function is being executed in functions

//invocing functions
//1.Method invocatio
//2.conditional invocation it used to be () but incase 
//whta was on the right  is null or undefined,it woule return a TypeError ,ES6 brought the ?() which returns an undefined and no exception is thrown

//Exmpale using if to invokr it
function square(x , log) {//the second argument is an optional function
    if (log){//if th e optional function is passed
        log(x);
    } //invoke it
    return x * x;   //return the square of the argument
}


//using ?.() invocationknowing that invoaction will  happen if actually ther e is a value to be invoked 
function square(x,log){ //the second argument is an optional function
    log?.(x);  //call the function if there is one
    return x * x;  //return the square of the argument
}



o.m()     // Regular property access, regular invocation
o?.m()     // Conditional property access, regular invocation
o.m?.()   // Regular property access, conditional invocation


// In the first expression, o must be an object with a property m and the
// value of that property must be a function. In the second expression, if o
// is null or undefined, then the expression evaluates to
// undefined. But if o has any other value, then it must have a
// property m whose value is a function. And in the third expression, o
// must not be null or undefined. If it does not have a property m, or
// if the value of that property is null, then the entire expression
// evaluates to undefined.