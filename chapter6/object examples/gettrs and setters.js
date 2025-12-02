// Accessor properties can be defined with an extension to the object
// literal syntax (unlike the other ES6 extensions we’ve seen here, getters
// and setters were introduced in ES5):
 let o = {
 // An ordinary data property
 dataProp: value,

 // An accessor property defined as a pair of functions.
 get accessorProp() { return this.dataProp; },
 set accessorProp(value) { this.dataProp = value; }
};
 
// Accessor properties are defined as one or two methods whose name is
// the same as the property name. These look like ordinary methods
// defined using the ES6 shorthand except that getter and setter
// definitions are prefixed with get or set. (In ES6, you can also use
//computed property names when defining getters and setters. Simply
// replace the property name after get or set with an expression in
// square brackets.

 let p = {
 // x and y are regular read-write data properties.
 x: 1.0,
 y: 1.0,
 // r is a read-write accessor property with getter and setter.
 // Don't forget to put a comma after accessor methods.
 get r() { return Math.hypot(this.x, this.y); },
 set r(newvalue) {
 let oldvalue = Math.hypot(this.x, this.y);
 let ratio = newvalue/oldvalue;
 this.x *= ratio;
 this.y *= ratio;
 },
 // theta is a read-only accessor property with getter only.
 get theta() { return Math.atan2(this.y, this.x); }
 };
 p.r     // => Math.SQRT2
 p.theta // => Math.PI / 4