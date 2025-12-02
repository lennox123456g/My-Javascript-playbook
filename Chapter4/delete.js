let o = {x:1, y:2};  //start with an object
delete o.x    //Delete one of ite properties 
"x" in o    //false: the property does not exist anymore
let  a =[1,2,3];  //start with an array
delete a[2]      //Dlete the last element of the array 
2 in a        //false  array element 2 does not exist anymore 
a.length       //3 note that the array length doesnt change though

///Deleting an array element leaves a “hole” in the array and does not change the array’s length.

 let p = {x: 1, y: 2};  //create an object
 delete p.x;   // Delete one of the object properties; returns true.
 typeof p.x;   // Property does not exist; returns "undefined".
 delete p.x;   // Delete a nonexistent property; returns true.
 delete 1;     // This makes no sense, but it just returns true.


 // Can't delete a variable; returns false, or SyntaxError in strict mode.
 delete p;
 // Undeletable property: returns false, or TypeError in strict mode.
 delete Object.prototype;