//One can use JSON.stringify()
//TO STRING,JOIN AND TO LOCALESTRING METHODS 

//1.JOIN METHOD
//Otherwise there arethree methods that do this ,join method 
//The join() method converts all the elements of an array to strings
// and concatenates them, returning the resulting string. You can specify
// an optional string that separates the elements in the resulting string. If
// no separator string is specified, a comma is used

let a = [1, 2, 3];
a.join()        // => "1,2,3"       
a.join(" ")      // => "1 2 3"      
a.join("")        // => "123" 
let b = new Array(10); // An array of length 10 with no elements    
b.join("-")            // => "---------": a string of 9 hyphens
 
// TOSTRING METHOD
[1,2,3].toString()          // => "1,2,3"
["a", "b", "c"].toString()  // => "a,b,c"
[1, [2,"c"]].toString()     // => "1,2,c"


//3.toLocaleString() is the localized version of toString()
//MORE RESEARCH NEEDED ABOUT IT 


//DETERMINING WHETHER A VALUE IS AN ARRAY OR NOT 
Array.isArray([])    // => true  
Array.isArray({})    // => false


//LEAR MORE ABOUT ARRAYLIKE OBJECTS AND HOW THEY BEHAVE 

//STRINGS AS ARRAYS 
let s = "test";
s.charAt(0)    // => "t"
s[1]           // => "e"


//Array methods like push(), sort(), reverse(), and splice() modify an array in
//place and do not work on strings