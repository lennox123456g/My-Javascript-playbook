//functions are invoked when called as 
//functions
//2. methods 
//3 through call() and apply() methods 
//4.As consructors 
//5through javascrit features that do not  
//appear like normal language invokations 


//1.AS methods and functions 
//this happens wen invoked with an invokation expression  that consists of a 
//function expression followed by an open parenthesis 

//if the function is a property of an object  or an element of an array ,,then its a m,ethod invokation expression 

 printprops({x: 1});
 let total = distance(0,0,2,1) + distance(2,1,3,5);
 let probability = factorial(5)/factorial(13);

// In an invocation, each argument expression (the ones between the
// parentheses) is evaluated, and the resulting values become the
// arguments to the function. These values are assigned to the parameters
// named in the function definition. In the body of the function, a
// reference to a parameter evaluates to the corresponding argument
// value.



//METHOD INVOKATION
//A method is nothing more than a javascript function that is stored in a property object 
o.m = f;   //so here  function m is a method of object o 

// Having defined the method m() of the object o, invoke it like this:
 o.m();
// Or, if m() expects two arguments, you might invoke it like this:
 o.m(x, y);

// . In a method-invocation expression like this, the object o becomes the
//  invocation context, and the function body can refer to that object by
//  using the keyword this. Here is a concrete example


let calculator = { // An object literal
    operand1: 1,
    operand2: 1,
    add() {        
// We're using method shorthand syntax for this function
 // Note the use of the this keyword to refer to the containing object.
        this.result = this.operand1 + this.operand2;
    }
 };
 calculator.add();  // A method invocation to compute 1+1.
 calculator.result  // => 2

 //METHOD CHAINING 

 //NESTED FUNCTION SAND THIS KEYWORD 
//  It is a common mistake to assume that a nested function
// defined within a method and invoked as a function can use this to
// obtain the invocation context of the method. The following code
// demonstrates the problem:

let o = {             // An object o.       
    m: function() {    // Method m of the object.
        let self = this;  // Save the "this" value in a variable.
        this === o        // => true: "this" is the object o.
        f();              // Now call the helper function     f().
        function f() {    // Now call the helper function 
            this === o    // => false: "this" is global or undefined
            self === o    // => true: self is the outer "this" value.
        }
    }
 };
 o.m();                    // Invoke the method m on the object o.

// Inside the nested function f(), the this keyword is not equal to the
// object o. This is widely considered to be a flaw in the JavaScript
// language, and it is important to be aware of it.
//The code abovedemonstrates one common workaround. Within the method m, we
// assign the this value to a variable self, and within the nested
// function f, we can use self instead of this to refer to the containing
// object

//WE can work arpund this using a n arrow function 
//we change the nested function to an arrow function
 const f1 = () => {
 this === o  // true, since arrow functions inherit this
 };

// Functions defined as expressions instead of statements are not hoisted,
// so in order to make this code work, the function definition for f will
// need to be moved within the method m so that it appears before it is
// invoked.
// Another workaround is to invoke the bind() method of the nested
// function to define a new function that is implicitly invoked on a
// specified object:
 const f2 = (function() {
 this === o  // true, since we bound this function to the outer this
 }).bind(this);


 //constructor invovations use the keyword new 
o = new Object();
o = new Object;
//these are equivalent  Constructor functions are intended to initialize objects, and this newly
// created object is used as the invocation context, so the constructor
// function can refer to it with the this keyword.

// Constructor functions do not normally use the return keyword
//they return implicitly when theyreach  the end of their body 



//Indirect Invocation
// JavaScript functions are objects, and like all JavaScript objects, they
// have methods. Two of these methods, call() and apply(), invoke
// the function indirectly. Both methods allow you to explicitly specify
// the this value for the invocation, which means you can invoke any
// function as a method of any object, even if it is not actually a method
// of that object. Both methods also allow you to specify the arguments
// for the invocation. The call() method uses its own argument list as
// arguments to the function, and the apply() method expects an array
// of values to be used as arguments. The call() and apply()
// methods are described in detail in 


//HINKS TO AVOID 

// There are various JavaScript language features that do not look like
// function invocations but that cause functions to be invoked. Be extra
// careful when writing functions that may be implicitly invoked, because
// bugs, side effects, and performance issues in these functions are harder
// to diagnose and fix than in regular functions for the simple reason that
// it may not be obvious from a simple inspection of your code when they
// are being called.
// The language features that can cause implicit function invocation
// include:

// The language features that can cause implicit function invocation
// include:
// If an object has getters or setters defined, then querying or
// setting the value of its properties may invoke those methods.
// See 
//§6.10.6 for more information.
// When an object is used in a string context (such as when it is
//concatenated with a string), its toString() method is
// called. Similarly, when an object is used in a numeric context,
// its valueOf() method is invoked. See 
//§3.9.3 for details.

// When you loop over the elements of an iterable object, there
// are a number of method calls that occur. 
//Chapter 12 explains
// how iterators work at the function call level and demonstrates
// how to write these methods so that you can define your own
// iterable types.
// A tagged template literal is a function invocation in disguise.
// §14.5 demonstrates how to write functions that can be used in
// conjunction with template literal strings.
// Proxy objects (described in 
//§14.7) have their behavior
// completely controlled by functions. Just about any operatio