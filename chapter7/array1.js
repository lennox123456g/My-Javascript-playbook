//An array  is an ordered collection 
//Every array has a length property 

//Arrays inherit properties from Array.protoype 
//from which they inherit methods 

//strings behave ile array lie objects 


//Creating Arrays 
//1.Array literals 
//... spread operator on iterable objects 
//using the Array() constructor 
//The Array .of() and array .from()  factory methods 


//Using array literals 
let empty = [];   //An array with no elements 
let primes = [2,3,5,7,11]; //An array with 5 numeric elements 
let misc = [1.1, true, "a"];  //three elements of different  types  + trailinng commas 

//array containning objects 
let b = [[1,{x:1 , y:2}], [2,{x:3, y:4}]];


//expressiona  as elements in an array 
let base = 1024;
let table = [base, base + 1, base + 2, base + 3];



//2.Usimg a spread operator 
//Including elemens of one array in another 

let a = [1,2,3];
let c =[0, ...a,4]; //b == [0,1,2,3,4] //the three dots spread the array a so that its elements within array bc that is being created 



let original = [1,2,3];
let copy = [...original];
copy[0] = 0;  // Modifying the copy does not change the original
original[0]   // => 1


//SPREAD operators turns strings to an array  ,king it an iterable 
let digits = [..."0123456789ABCDEF"];
digits // => ["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E", "F"]



//REMOVING DUPLICATE ELEMENTS IN A AN ARRAY ,WE TURN THE EEMENTS TO A SET AND THEN CONVERT BACK TO AN ARRAY using a aspread operator 
let letters = [..."hello world"];
[...new Set(letters)]    // =>["h"","e","l","o","w","r","d"]




//Invoking teh Array constructor  to create arrays 

let d = new Array();  //this an empty array and equivalent to array literal []

let e = new Array(10);//the 10 is the length which is the argumet we have given it //good for preallocating an array 

//since a single numeric element(argument) is taken as the length  so this method can create a single elemnt array  but when many they become elements 

//ES6 solve this with the Array.of() function to adress this 


//Aray.of()

Array.of()    //=> []; returns empty array with no arguments 
Array.of(10)  // => [10]; can create arrays witha single numeric element 
Array.of(1,2,3)   // => [1, 2, 3]


//4.Using Array.from()
//i wont use this 