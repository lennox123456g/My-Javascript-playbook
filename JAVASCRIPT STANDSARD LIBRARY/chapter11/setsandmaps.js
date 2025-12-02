//so object property names can be strings whose value can be set to true 
//and objects  inherit the toString normally which is not intended to be part of a map or a set 


//So ES6 intriduced the set and map classes 


//SET CLASS 
//sets are neither ordered nor indexed 
//they do not allow duplicates , you are either a membe ror you are  not   unlike arras 


//creating a new set using a set constructor 
let s = new Set(); //a neww empty set 
let t = new Set([1,s])  //A new set with two members 
//the t is not accep[ted since by convention the set constructor should not atke an array as an argument 


//The argument needs to be an iterable object even other set objects 

//for example 
let t1 = new Set(s)   //A new set that copies the elements of s 
let unique = new Set("Mississipi");  //4elements: "M" , "i", "s", an "p"

//if you check its length 
unique.size    //=> 4 


///Sets dont need to be intitialised when you cteate them
//one can just  use add(), delete and clear to add or remove elemnts for them 
let s1 = new Set();  // Start empty
s1.size   //=> 0
s1.add(1);  // Add a number
s1.size        // => 1; now the set has one member
s1.add(true);   //Add anoher value , not that it is fine to mix types
s1.size  //=> 2  
s1.add([1,2,3]);     // Add an array value
s1.size              // => 3; the array was added, not its elements 
s1.delete(1)         // => true: successfully deleted element 1
s1.size              // => 2: the size is back down to 2
s1.delete("test")    // => false: "test" was not a member, deletion failed
s1.delete(true)      // => true: delete succeeded
s1.delete([1,2,3])   // => false: the array in the set is different
s1.size              // => 1: there is still that one array in the set
s1.clear();          // Remove everything from the set
s1.size              // => 0

//Add takes a single argument at a time  ,, to add multiple values to the set  we use chained methods 
s1.add('a').add('b').add('c');
//for arrays ,it only adds the array itself and not the array element to the set 


//set membership is based on the strict equality operaator in javascript 
// Finally, it is very important to understand that set membership
// is based on strict equality checks,like the === operator
// performs. A set can contain both the number 1 and the string
// "1", because it considers them to be distinct values. When the
// values are objects (or arrays or functions), they are also
// compared as if with ===. This is why we were unable to
// delete the array element from the set in this code. We added an
// array to the set and then tried to remove that array by passing a
// different array (albeit with the same elements) to the
// delete() method. In order for this to work, we would have
// had to pass a reference to exactly the same array.




///TO NOTE ABOUT SETS IN PYTHON 
// Python programmers take note: this is a significant difference between JavaScript
// and Python sets. Python sets compare members for equality, not identity, but the
// trade-off is that Python sets only allow immutable members, like tuples, and do
// not allow lists and dicts to be added to sets.


//IN practice sets are used for testing memmbership
//we can use the has() which will be very fast no matter the number of set objects 
//or the include() method of an arary which can aswell be used  and its slower 
let oneDigitPrimes = new Set([2,3,5,7]);
oneDigitPrimes.has(2)    // => true: 2 is a one-digit prime number
oneDigitPrimes.has(3)    // => true: so is 3
oneDigitPrimes.has(4)    // => false: 4 is not a prime
oneDigitPrimes.has("5")  // => false: "5" is not even a number

//ses are iterable and so one can use the for/of loop 
let sum = 0;
for(let p of oneDigitPrimes) { // Loop through the one-digit primes
    sum += p;      // and add them up            
}
sum   // => 17: 2 + 3 + 5 + 7



// Because Set objects are iterable, you can convert them to arrays and
// argument lists with the ... spread operator:
[...oneDigitPrimes]         // => [2,3,5,7]: the set converted to an Array
Math.max(...oneDigitPrimes) // => 7: set elements passed as function arguments


//In addition to being iterable, the Set class also implements a
// forEach() method that is similar to the array method of the same name:
let product = 1;
oneDigitPrimes.forEach(n => { product *= n; });
product     // => 210: 2 * 3 * 5 * 7

// The forEach() of an array passes array indexes as the second
// argument to the function you specify. Sets don’t have indexes, so the
// Set class’s version of this method simply passes the element value as
// both the first and second argument.