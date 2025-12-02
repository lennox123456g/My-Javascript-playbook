//ES6 way of defining functions using  => (arrow operator) to separate the argument list from the function body
//These are called arrow functions
//They are commonly used ewhen you want to pass an unnamed function to another function as an argument 
let y=2;
const plus1 = x => x + 1; //input x maps to  the output x + 1
//here the first x is the parameter

const square = x => x * x; //the input x maps to the output x * x

//invoking a function
plus1(y) //returns 4
square(plus1(y)) //returns 16