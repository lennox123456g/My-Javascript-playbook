//functions can be assigned to a variable
//A function is a named parametised block of javascript code you define once and invoke
y = 3

function plus1(x) {//define a function named plus 1 with parameter x
    return x + 1;
};

let square = function(x){
    return x * x;//computing the functions value
};
plus1(y)

//invoking two functions in one expression
square(plus1(y)) //answer is 16