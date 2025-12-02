//new is used to create objects 
//it is followed by a function invoctaion (constructers) to intitialise the newly ceated object 
//here we used built it constuctors for the  built in types 
let o = new object(); //craete an empty object same as {}
let a = new Array(); //create an empty array same as []
let d = new Date(); //craete a date object to represent the current time 
let r = new Map(); //create a map objest fo key value mapping 


//one can craete there own constructor functions 
//note these are used when one chooses to use new to create obects 

///PROPERTY INHERITANCE 

//ALMOST ALLL OBJECTS USE A PROTOTYPE,,
//THEY GET THERE VALUE SFROM THE PROTOTYPE OBJECT
//SO THERE VALUES ARE PROTOTYPES 


let o1 = object.create( {x:1 , y:2});
o1.x + o1.y
//o1  is the new object ,which takes x  as uts fiest property and 1 as its first prototype 

//creating an object without a prototype 
//we pass null or  object.ptototype 
let o2 = object.create(null);
let o3 = object.create(object.prototype);
//all thes eare empty objects ceated using the new key word 
//object.create() is very important  an dso important when you want to guard against unintended  modification of an object 
//by a library functuon that yiou do not have control over 
