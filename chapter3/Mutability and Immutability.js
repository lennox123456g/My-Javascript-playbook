//Primitive types include  (undefined, null, booleans, numbers, and strings) and are mmutable
//The mutable are objects and arrays and functions 
//however.Since strings are like arrays of characters, you might expect to be able
// to alter the character at any specified index. In fact, JavaScript does not
// allow this, and all string methods that appear to return a modified string
// are, in fact, returning a new string value.

//Example 
let s = "hello";
s.upperCase();  //returns "HELLO"  ut does not alter s
s               // hello  //the original string has not changed 


//Primitives are also compared by value: two values are the same only if
//they have the same value. This sounds circular for numbers, booleans,
// null, and undefined: there is no other way that they could be
// compared. Again, however, it is not so obvious for strings. If two
// distinct string values are compared, JavaScript treats them as equal if,
// and only if, they have the same length and if the character at each index
// is the same.


//Mutability of object values 
let o = {x: 1};  //start with an empty object
o.x = 2;     //Mutate by chnaging the value of a propert
o.y = 3;   //mutate it again by adding a new property

let a = [1,2,3]  //arrays are also mutable
a[0] = 0;        //change the value of the array elemant
a[3] = 4;        //Add a new array element

// Objects are not compared by value: two distinct objects are not equal
//even if they have the same properties and values. And two distinct
// arrays are not equal even if they have the same elements in the same order

let o = {x : 1}, p ={x :1}; //Two objects with the same properties 
o === p    //false ,distinct objects are never equal
let a =[], b=[];  // to distinct empty arrays 
a === b          // false    distinct arrays are never equal


//NOTE 
//Objects are sometimes called reference types to distinguish them from
// JavaScript’s primitive types. Using this terminology, object values are
// references, and we say that objects are compared by reference: two
// object values are the same if and only if they refer to the same
// underlying object.
let a = [];      //the variable a refers to an empty array
let c = a;       //now c refers to the same array
c[0] = 1;      //mutate te array refffered to by variable c 
a[0]           //1 //the change is also visible through variable a
a === c        //true  a and c refer to same object, so they are equal



// As you can see from this code, assigning an object (or array) to a
// variable simply assigns the reference: it does not create a new copy of
// the object. If you want to make a new copy of an object or array, you
// must explicitly copy the properties of the object or the elements of the
// array. This example demonstrates using a for loop 
let a = ["a","b","c"]; //an array we want to opy 
let c = [];    //a distinctive array we want to copy into

//for loop
for(let i = 0; i < a.length; i++){//for each index of a
    c[i] = a[i];  //copy an element of a into c
}


//New method of copying in ES6
let d = Array.from(c);   //in ES6 copy arrays with Array.from()



//comparing objects and arrays by property or elements
//we must compare their proprties or elements

function equalArrays(a,b){
    if (a === b) return true;    //identical arrays are equal
    if (a.length !== b.length) return false; //different size arrays are not equal
    for(let i = 0; i < a.length; i++){//loop through all elements
        if (a[i]  !== b[i]) return false; //if any differ,arrays not equal
    }
    return true       //otherwise return true
}