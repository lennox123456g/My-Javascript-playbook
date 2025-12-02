//so property name in objects can be symbo;s with gthe introduction of ES6 ,befoe they could be only strings 
let strname = "string name";    //a string to use as a property name 
let symname = symbol("propname")  //a symbol to use as a  property name 
typeof strname   //=>string //string name is string 
typeof symname   //symbo; //the type of symname is symbol


let o ={};  //cretae a new object
o[strname] = 1;  //define a property with a stringname
o[symname] = 2 ;  //define a property witha symbol name 

//Accessing the properties
o[strname]   //=>1 //access the strname property 
o[symname]   //=>2 // access the sympbol named property 


//To obtain symbol syntax you call the Symbol function
//this function never returns the same value twice evn whe called with same argument


//they were introduced in ES6 together with for loops and iterable objects

//Symbol.iterator is a symbol value that can be used as a method to make object iterable

//The Symbol() function takes an optional string argument and returns
//a unique Symbol value. If you supply a string argument, that string will
// be included in the output of the Symbol’s toString() method.
// Note, however, that calling Symbol() twice with the same string
// produces two completely different Symbol values.
let s = Symbol("sym_x");
s.toString()             // => "Symbol(sym_x)"

//To serve this latter use case, JavaScript defines a global Symbol
//registry. The Symbol.for() function takes a string argument and
//returns a Symbol value that is associated with the string you pass. If no
//Symbol is already associated with that string, then a new one is created
//and returned; otherwise, the already existing Symbol is returned. That
//is, the Symbol.for() function is completely different than the
//Symbol() function: Symbol() never returns the same value twice,
//but Symbol.for() always returns the same value when called with
//the same string. The string passed to Symbol.for() appears in the
//output of toString() for the returned Symbol, and it can also be
//retrieved by calling Symbol.keyFor() on the returned Symbol

let p = Symbol.for("shared");
let t =Symbol.for("shared");
p === t    //true
p.toString()     //=>Symbol(shared)
Symbol.keyFor(t) //shared
