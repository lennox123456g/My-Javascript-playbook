//these are javascripts commands or sentences 
//these are excute to make something happen while expressions are executed to produce a value


//Expression statements 
//these are sttatements taht have side effects 

//these include assignment statements 
//these include ++ -- they can change variable values just like as if assignment had been performed 
counter++;
//delete expression
delete o.x;

//also function calls are expression statements 
console.log(debugMessage);
displaySpinner();    //this is  ahypotheca;l function to dispaly a spinner in a web app

//if a  function has no side effct,there is no sense in calling it ,unless it is
//part of a larger expression or an assignment statement.
//for example you wouldnt just compute cosine and discard the result 
Math.cos(x);

//but you might well compute the value and assign it to a variable for future use 
cx = Math.cos(x);


//But note that each line of code is terminated with a semi colon

//compound and empty statements 
//commas combine multiple expressions into a single expressions ,
// so statement block combine multiple sttaements into a single compound sttaemnt

//statement block is a sequenve of sttatements enclosed in curly braces

{//compound statement
    x = Math.PI;
    cx = Math.cos(x);
    console.log("cos(π) =" + cx);
}

//empty statement 
;

//compund statements allow you to use multiple statements when javascript expectsb one statement
//while the empty statement is the opposite and it allows you to use no statement where one is expected 

//example 
for (let i = 0; i < a.length; a[i++] = 0);
//here in this loop, all the work is done by expression a[i++] = 0, and 
//no loop body is necessary
//javascript syntax requires a statement as a loop body,however so an empty statement,just a bare semi colon is used 

//NB:It doesnot end with a semi colon


// Note that the accidental inclusion of a semicolon after the right
// parenthesis of a for loop, while loop, or if statement can cause
// frustrating bugs that are difficult to detect. For example, the following
// code probably does not do what the author intended:
 if ((a === 0) || (b === 0));  // Oops! This line does nothing...
 o = null;          // and this line is always  executed

//if you use an empty sttaement , make a comment n the code 
for(let i = 0; i < a.length; a[i++] = 0) /* empty */ ;

//// 5.8 Summary of JavaScript Statements
//// This chapter introduced each of the JavaScript language’s statements,
//// which are summarized in 
////Table 5-1.
//// Table 5-1. JavaScript statement syntax
//// Statement
//// Purpose
//// break
//// Exit from the innermost loop or switch or from named enclosing 
////statement
//// case
//// Label a statement within a switch
//// class
//// Declare a class
//// const
//// Declare and initialize one or more constants
//// continue
//// Begin next iteration of the innermost loop or the named loop
//// debugger
//// Debugger breakpoint
//// default
//// Label the default statement within a switch
//// do/while
//// An alternative to the while loop
////export
//// Declare values that can be imported into other modules
//// for
//// An easy-to-use loop
//// for/await
//// Asynchronously iterate the values of an async iterator
//// for/in
//// Enumerate the property names of an object
//// for/of
//// Enumerate the values of an iterable object such as an array
//// function
//// Declare a function
//// if/else
//// Execute one statement or another depending on a condition
//// import
//// Declare names for values defined in other modules
//// label
//// Give statement a name for use with break and continue
//// let
//// Declare and initialize one or more block-scoped variables (new 
////syntax)
//// return
//// Return a value from a function
//// switch
//// Multiway branch to case or default: labels
//// throw
//// Throw an exception
//// try/catch/final
//// ly
// Handle exceptions and code cleanup
// “use strict”
// Apply strict mode restrictions to script or function
// var
// Declare and initialize one or more variables (old syntax)
// while
// A basic loop construct
// with
// Extend the scope chain (deprecated and forbidden in strict mode)
// yield
// Provide a value to be iterated; only used in generator functions