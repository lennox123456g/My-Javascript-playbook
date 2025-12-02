//Relational expressions always evaluate to true or false, so when
// used like this, the && operator itself returns true or false.
// Relational operators have higher precedence than && (and ||), so
// expressions like these can safely be written without parentheses.

x === 0 && y === 0   // true if, and only if, x and y are both 0
//from left to right 
let o = {x : 1};
let p = null;
o && o.x    //1:o  is truthy ,so return value of o.x
p && p.x    //null: p is falsy , so return it and dont evaluate p.x

//thsi si called short circuiting 

if (a === b) stop(); //Invoke stop() on;y if a === b
(a === b) && stop(); //This doe the same thing


//!
!! //tow of tem can inveres the value
// DeMorgan's Laws
 !(p && q) === (!p || !q)  // => true: for all values of p and q
 !(p || q) === (!p && !q)  // => true: for all values of p and q