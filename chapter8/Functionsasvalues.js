function square(x) { return x*x; }

let s = square;  // Now s refers to the same function that square does
square(4)        // => 16
s(4)             // => 16

//functions assigned to object properties 
let o = {square: function(x) { return x*x; }}; // An object literal
let y = o.square(16);            // y == 256

//functions as array elements 
// Functions don’t even require names at all, as when they’re assigned to array elements:
let a = [x => x*x, 20]; // An array literal
a[0](a[1])              // => 400

//the are used in the sortmethod of arrays to sort()