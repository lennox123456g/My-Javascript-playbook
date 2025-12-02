let o = {}; //o inherits methods and properties from object.prototype 
let p = Object.create(o) //p inherits properties from o and object and object.prototypes
let q = Object.create(p)  //q inherits properties from p,o,obeject.prototype

//a simlar property of same name as that of the proototype replaces theath in the prototype 
//But the property in the prototype is not changed,but just hidden

let unitcircle = {r:1}; //an object to inherit from 

let c = Object.create(unitcircle); //c inherits the property r 
c.x = 1; c.y=1;  //c here i defining two properties of its own 
c.r = 2  //here c is overriding its inherited property
//but in actaul sense the prototype propertyy r and its value are just idden 



unitcircle.r   //=> 1  hence the prototype is not affected 