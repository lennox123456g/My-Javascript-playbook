//we use the 9n operator, hasOwn, and propertyIsEnumerable()

let o  = {x:1};

"x" in o //true  o has its own property x 
"y" in o  //flase there is no property y 
"toString" in o  //true since x inherits the toString property 

//hasownproperty  and proprty isEnumerable this is true for only owned properties and not inherited ones
o.hasOwnProperty("toString")  //false since toString is an inherited property 


//ALTERNATIVELY 
let p = {x:1};

p.x  !== undefined  //true p has property x 
p.y !== undefined  //false: o doesnot have a property y 
o.toString !== undefined  //=> true o inherits a toString property 


//But if we set a an own property to undefined 
// the !== operator equates the property to false but in equates iy to true 

let r = {y: undefined};
r.y !== undefined  //false property exists but is undefined 
"x" in r    //true  the property exists 
   



