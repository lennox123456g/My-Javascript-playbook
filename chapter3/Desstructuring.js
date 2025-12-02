// Destructuring Assignment
// ES6 implements a kind of compound declaration and assignment
// syntax known as destructuring assignment. In a destructuring
// assignment, the value on the righthand side of the equals sign is an
// array or object (a “structured” value), and the lefthand side specifies
// one or more variable names using a syntax that mimics array and
// object literal syntax. When a destructuring assignment occurs, one or
// more values are extracted (“destructured”) from the value on the right
// and stored into the variables named on the left. Destructuring
// assignment is perhaps most commonly used to initialize variables as
// part of a const, let, or var declaration statement, but it can also be
// done in regular assignment expressions (with variables that have
// already been declared). And, as we’ll see in §8.3.5, destructuring can
// also be used when defining the parameters to a function.
// Here are simple destructuring assignments using arrays of values:

 let [x,y] = [1,2];  // Same as let x=1, y=2
 [x,y] = [x+1,y+1];  // Same as x = x + 1, y = y + 1
 [x,y] = [y,x];      // Swap the value of the two variables
 [x,y]               // => [3,2]: the incremented and swapped values



//Notice how destructuring assignment makes it easy to work with
// functions that return arrays of values:
// Convert [p,q] coordinates to [r,theta] polar coordinates
 function toPolar(x, y) {
    return [Math.sqrt(xr*x+y*y), Math.atan2(y,x)];
 }
 // Convert polar to Cartesian coordinates
function toCartesian(r, theta) {
 return [r*Math.cos(theta), r*Math.sin(theta)];
 }
let [r,theta] = toPolar(1.0, 1.0);  // r == Math.sqrt(2); theta == Math.PI/4 
let [p,q] = toCartesian(r,theta);   // [p, q] == [1.0, 1,0]

// We saw that variables and constants can be declared as part of
// JavaScript’s various for loops. It is possible to use variable
// destructuring in this context as well. Here is a code that loops over the
// name/value pairs of all properties of an object and uses destructuring
// assignment to convert those pairs from two-element arrays into
// individual variables:
 let o = { x: 1, y: 2 }; // The object we'll loop over
 for(const [name, value] of Object.entries(o)) {
 console.log(name, value); // Prints "x 1" and "y 2"
 }

//The number of variables on the left of a destructuring assignment does
// not have to match the number of array elements on the right. Extra
// variables on the left are set to undefined, and extra values on the
// right are ignored. The list of variables on the left can include extra
// commas to skip certain values on the right
let [k,l] = [1];     // x == 1; y == undefined
[k,l] = [1,2,3];      // x == 1; y == 2
[,k,,l] = [1,2,3,4]; // x == 2; y == 4

// If you want to collect all unused or remaining values into a single
// variable when destructuring an array, use three dots (...) before the
// last variable name on the left-hand side:
let [j, ...t] = [1,2,3,4];  //  t== [2,3,4]

//the three dots are also used to indicate that all remaining function arguments should be collected into a single array 
let [a, [d, c]] = [1, [2,2.5], 3]; // a == 1; d == 2; c == 2.5
let [first, ...rest] = "Hello"; // first == "H"; rest == ["e","l","l","o"]

 let transparent = {r: 0.0, g: 0.0, b: 0.0, a: 1.0}; // A RGBA 
color
 let {s, g, b} = transparent;  // s == 0.0; g == 0.0; b == 0.

// The next example copies global functions of the Math object into
// variables, which might simplify code that does a lot of trigonometry:
// Same as const sin=Math.sin, cos=Math.cos, tan=Math.tan
 const {sin, cos, tan} = Math;
// Notice in the code here that the Math object has many properties other
// than the three that are destructured into individual variables. Those that
// are not named are simply ignored. If the lefthand side of this
// assignment had included a variable whose name was not a property of
// Math, that variable would simply be assigned undefined.
// In each of these object destructuring examples, we have chosen
// variable names that match the property names of the object we’re
// destructuring. This keeps the syntax simple and easy to understand, but
// it is not required. Each of the identifiers on the lefthand side of an
// object destructuring assignment can also be a colon-separated pair of
// identifiers, where the first is the name of the property whose value is to
// be assigned and the second is the name of the variable to assign it to:
 // Same as const cosine = Math.cos, tangent = Math.tan;
 const { cos: cosine, tan: tangent } = Math;
// I find that object destructuring syntax becomes too complicated to be
// useful when the variable names and property names are not the same,
// and I tend to avoid the shorthand in this case. If you choose to use it,
// remember that property names are always on the left of the colon, in
// both object literals and on the left of an object destructuring
// assignment.
// Destructuring assignment becomes even more complicated when it is
// used with nested objects, or arrays of objects, or objects of arrays, but
// it is legal:
let pointes = [{x: 1, y: 2}, {x: 3, y: 4}];   // An array of  two point objects
 let [{x: x1, y: y1}, {x: x2, y: y2}] = points; // destructured into 4 variables.
 (x1 === 1 && y1 === 2 && x2 === 3 && y2 === 4) // => true

//Or, instead of destructuring an array of objects, we could destructure an
// object of arrays:
 let pointers = { p1: [1,2], p2: [3,4] };         // An object with 2 array props
 let { p1: [x11, y11], p2: [x22, y22] } = pointers;   // destructured into 4 vars
 (x1 === 1 && y1 === 2 && x2 === 3 && y2 === 4) // => true
// Complex destructuring syntax like this can be hard to write and hard to
// read, and you may be better off just writing out your assignments
// explicitly with traditional code like let x1 = points.p1[0];.

//nested arrays