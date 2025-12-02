const PROPERTY_NAME = "p1";//we want this to be used at run time 
function computePropertyName() { return "p" + 2; }
let p = {
    [PROPERTY_NAME]: 1,
    [computePropertyName()]: 2
};
p.p1 + p.p2 // => 3


//Computed Property Names
// Sometimes you need to create an object with a specific property, but
// the name of that property is not a compile-time constant that you can
//type literally in your source code. Instead, the property name you need
// is stored in a variable or is the return value of a function that you
// invoke. You can’t use a basic object literal for this kind of property.
// Instead, you have to create an object and then add the desired
// properties as an extra step:


// It is much simpler to set up an object like this with an ES6 feature
// known as computed properties that lets you take the square brackets
// from the preceding code and move them directly into the object literal: