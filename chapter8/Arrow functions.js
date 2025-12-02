//Note that, when writing an arrow function, you must not put a new line
//between the function parameters and the => arrow.

// Note that functions defined using
//  the arrow syntax behave differently: they always inherit the this
//  value that is in effect where they are defined

// The concise syntax of arrow functions makes them ideal when you
// need to pass one function to another function, which is a common thing
// to do with array methods like map(), filter(), and reduce()

//the arrow is used to separate the function parameters and the function body 
//these are also expression sinstead of statements so there is no need for a function name 

// you can’t refer to a function defined as an expression until it is
// assigned to a variable thsi also is a must for an arrow function

const sum = (x,y) => { return x + y};

// But arrow functions support an even more compact syntax. If the body
//  of the function is a single return statement, you can omit the
//  return keyword, the semicolon that goes with it, and the curly
//  braces, and write the body of the function as the expression whose
//  value is to be returned:

const sums = (x, y) => x + y;

//if it has one arameter ,we can omit the parenthesis 

const polynomialn = x => x*x + 2*x + 3;

//an arrow function with no parameters must be written with an empty pair of parenthesis 
const constantFunc = () => 42;



// Also, if the body of your arrow function is a single return statement
// but the expression to be returned is an object literal, then you have to
// put the object literal inside parentheses to avoid syntactic ambiguity
// between the curly braces of a function body and the curly braces of an
// object literal:
 const f = x => { return { value: x }; };  // Good: f() //returns an object
 const g = x => ({ value: x });      // Good: g()        returns an object
 const h = x => { value: x };        // Bad: h() returns       nothing
 const i = x => { v: x, w: x };       // Bad: Syntax    Error
 


// Make a copy of an array with null elements removed.
let filtered = [1,null,2,3].filter(x => x !== null); // 
//filtered == [1,2,3]  
// Square some numbers:
let squares = [1,2,3,4].map(x => x*x);               
squares == [1,4,9,16]


//Arrow functions differ from functions defined in other ways in one
// critical way: they inherit the value of the this keyword from the
// environment in which they are defined rather than defining their own
// invocation context as functions defined in other ways do. This is an
// important and very useful feature of arrow functions, and we’ll return
// to it again later in this chapter. Arrow functions also differ from other
// functions in that they do not have a prototype property, which
// means that they cannot be used as constructor functions for new classes


//they dont have the natural methods ot from the prototype