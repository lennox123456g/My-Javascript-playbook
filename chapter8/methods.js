//apply()
//bind()
let biggest = Math.max.apply(Math, arrayOfNumbers);
//trace() function defined in the following is similar to the
 //timed() 

//The primary purpose of bind() is to bind a function to an object.

function f(y) { return this.x + y; } // This function needs to be bound
 let o = { x: 1 };         // An object we'll bind            to
 let g = f.bind(o);         // Calling g(x) invoke f() on o
 g(2)                        // => 3         
let p = { x: 10, g };         // Invoke g() as a        method of this object p.g(2)                       // => 3: g is still  bound to o, not p. 


//for now i am not using most of these methods 

