///using a for in loop to copy properties of one object into another object 
let target = {x:1}, source={y:2, z:3};
for (let key in Object.keys(source)){//using the object.keys method to get the properties of source into an array  s0o a key in the array
    target[key] = source[key];
}

target //=>  {x: 1, y: 2, z: 3}


//the extend function in frameworks does this 
//since its common function

//NOWADAYS object.assign() can do what this function does
//takes two arguments 


// It is straightforward to write other property manipulation utilities like
// this merge() function. A restrict() function could delete
// properties of an object if they do not appear in another template object,
// for example. Or a subtract() function could remove all of the
// properties of one object from another object.
