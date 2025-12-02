///... three dotts is the spread operator 
//can e used to copy properties of an existing object into a new object 
let position = {x:0 , y:0};
let dimensions = {
    width: 100,
    height: 75
};
let rect = { ...position, ...dimensions};//passoing properties of positon and dimensions to rect ..there properties have been spread out in rect 
rect.x + rect.width + rect.height //=> 175


///its on here in object where these three dots cause this ,otehrwise theybehave differently in other javascript contexts

//If the object that is spread and the object it is being spread into both
// have a property with the same name, then the value of that property
// will be the one that comes last:


let o = { x: 1 };
let p = { x: 0, ...o };
p.x   // => 1: the value from object o overrides the initial 
value
let q = { ...o, x: 2 };
q.x   // => 2: the value 2 overrides the previous value from o


//Also note that the spread operator only spreads the own properties of
// an object, not any inherited ones:
 let j = Object.create({x: 1}); // o inherits the property x
 let d = { ...o };
 d.x                            // => undefined