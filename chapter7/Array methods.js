//Array iterator methods  ,,they take the function yiu are to use as the first argument  which has three arguments 
//they take a functions that mkes some changes on the array ,it takes three argunent s
//the value of the element ,the index of the elemnt and the array itesel
//the first is enough but when we provide the 2 nd argument it becomes the value
//of the this keyword 

//For each()
 let data = [1,2,3,4,5], sum = 0;
 // Compute the sum of the elements of the array
 data.forEach(value => { sum += value; });          
15
 // sum == 
// Now increment each array element
 data.forEach(function(v, i, a) { a[i] = v + 1; }); // data == 
[2,3,4,5,6]


MAP()
// The map() method passes each element of the array on which it is
// invoked to the function you specify and returns an array containing the
// values returned by your function. For example:
let b = [1, 2, 3];
b.map(x => x*x)   // => [1, 4, 9]: the function takes input x and returns x*x


// The function you pass to map() is invoked in the same way as a
// function passed to forEach(). For the map() method, however, the
// function you pass should return a value. Note that map() returns a
// new array: it does not modify the array it is invoked on. If that array is
// sparse, your function will not be called for the missing elements, but
// the returned array will be sparse in the same way as the original array:
// it will have the same length and the same missing elements.



// FILTER()
// The filter() method returns an array containing a subset of the
// elements of the array on which it is invoked. The function you pass to
// it should be predicate: a function that returns true or false. The
// predicate is invoked just as for forEach() and map(). If the return
// value is true, or a value that converts to true, then the element
// passed to the predicate is a member of the subset and is added to the
// array that will become the return value. Examples:
let a = [5, 4, 3, 2, 1];
a.filter(x => x < 3)         // => [2, 1]; values less than 3
a.filter((x,i) => i%2 === 0) // => [5, 3, 1]; every other value



// Note that filter() skips missing elements in sparse arrays and that
// its return value is always dense. To close the gaps in a sparse array,
// you can do this:
 let dense = sparse.filter(() => true);
//And to close gaps and remove undefined and null elements, you can
// use filter, like this:
 a = a.filter(x => x !== undefined && x !== null);



// Find() and finIndex()
let c = [1,2,3,4,5];
c.findIndex(x => x === 3)  // => 2; the value 3 appears at index 2
c.findIndex(x => x < 0) // => -1; no negative numbers in the array


c.find(x => x % 5 === 0)   // => 5: this is a multiple of 5
c.find(x => x % 7 === 0)   // => undefined: no multiples of 7 in the array



//EVERY METHOD   itstrue if the condition is passed by all elements  and false if 
//an elemnt doesnt meet the condition 
//THis one works like the mathematical for all,its like checking  the entire array 
let d = [1,2,3,4,5];
d.every(x => x < 10)      // => true: all values are < 10.
a.every(x => x % 2 === 0) // => false: not all values are even.



//Some()  
//this condition passes the moment an element in the array passes the condition 
 let t = [1,2,3,4,5];
 t.some(x => x%2===0)  // => true; t has some even numbers.
 t.some(isNaN)         
// => false; t has no non-numbers.


// Note that both every() and some() stop iterating array elements as
// soon as they know what value to return. some() returns true the
// first time your predicate returns <code>true</code> and only iterates
// through the entire array if your predicate always returns false.
// every() is the opposite: it returns false the first time your
//predicate returns false and only iterates all elements if your
// predicate always returns true. Note also that, by mathematical
// convention, every() returns true and some returns false when
// invoked on an empty array


//Reduce() and reduce right()

///combine elements of an array to produce a single element ,could be used for addittion ,su btraction,etc 
 let f = [1,2,3,4,5];
f.reduce((x,y) => x+y, 0)      // => 15; the sum of the     values
f.reduce((x,y) => x*y, 1)       // => 120; the product of the values
f.reduce((x,y) => (x > y) ? x : y) // => 5; the largest of the values
//when you dont specify  initial values ,the  function uses the first two elements as the initial arguments ,,like in example 3 

// In the first
// example, the reduction function is first called with arguments 0 and 1.
// It adds these and returns 1. It is then called again with arguments 1 and
// 2 and returns 3. Next, it computes 3+3=6, then 6+4=10, and finally
// 10+5=15. This final value, 15, becomes the return value of
// reduce()


//reduce() takes two arguments. The first is the function that
// performs the reduction operation. The task of this reduction function is
// to somehow combine or reduce two values into a single value and to
// return that reduced value. In the examples we’ve shown here, the
// functions combine two values by adding them, multiplying them, and
// choosing the largest. The second (optional) argument is an initial value
// to pass to the function.


//there is ReduceRight  but i am not to use it now 



//FLAT 
//returns an array of the complex array
[1, [2, 3]].flat()    // => [1, 2, 3]
 [1, [2, [3]]].flat()  // => [1, 2, [3]]

//When called with no arguments, flat() flattens one level of nesting.
 let a1 = [1, [2, [3, [4]]]];
 a1.flat(1)   // => [1, 2, [3, [4]]]
 a1.flat(2)   // => [1, 2, 3, [4]]
 a1.flat(3)   // => [1, 2, 3, 4]
 a1.flat(4)   // => [1, 2, 3, 4]


 //i wont use the flatmap() method 


//concat()
let a2 = [1,2,3];
a2.concat(4, 5)          // => [1,2,3,4,5]
a2.concat([4,5],[6,7])   // => [1,2,3,4,5,6,7]; arrays are flattened
a2.concat(4, [5,[6,7]])  // => [1,2,3,4,5,[6,7]]; but not nested arrays
a        // => [1,2,3]; the original array is  unmodified
 
//flattens some but doesnt flatten arrays of arrays 
// push() or splice() are better to use 
push()  //apped sone more elemnt on the array but doesnt flatten the array arguments 
pop()    // deletes the last element ,decrements the array length 

let stack = [];
stack.push(1,2);    //stack == [1,2]
stack.pop();    //stcak == [1];

let stacks = [];       // stack == []
stacks.push(1,2);      // stack == [1,2];
stacks.pop();          // stack == [1]; returns 2
stacks.push(3);        // stack == [1,3]
stacks.pop();          // stack == [1]; returns 3
stacks.push([4,5]);    // stack == [1,[4,5]]
stacks.pop()           // stack == [1]; returns [4,5]
stack.pop();           // stack == []; returns 1


//just like pop and push ,shift and unshift do the same but from the start not the end 
//its better to use push to add elemnts at end of an array then always using shift and unshift where elemts are alwaysa shifted down and down when something is added or removed 
let q = [];    //q == []
q.push(1,2);   //q == [1,2]
q.shift();     //q == [2] returns 1 
q.push(3)      //q == [2,3]
q.shift()      // q == [3] rturns 2
q.shift()      //q == []; returns 3 


//UNSHIFT IS GOOD  WITHA SPECIFIC ORDER THHAT YOU WOULD WANT ADDED ELEMENTS TO TAKE 
let a4 = [];      // a == []      
a4.unshift(1)      // a == [1]
a4.unshift(2)      // a == [2, 1]     
a4 = [];           // a == []     
a4.unshift(1,2)    // a == [1, 2]   



//SLICING AN ARRAY
let g = [1,2,3,4,5];
g.slice(0,3);    //Returns [1,2,3]
g.slice(3)       //Returns [4,5] from the start position to the end of the array 
g.slice(1, -1);  //Returns [2,3,4]
g.slice(-3,2)    //Returns [3]


//splice can delete and insert unlike slice that only deletes 
//splice takes two arfuments one is first one is the start ,2nd one is the length to be sliced ,,if \
//the secpond one is not given ,all elements from the start of the splice till the end are ommitted 
let a5 = [1,2,3,,4,5,6,7,8];
a5.splice(4)    //  => [5,6,7,8]; a is now [1,2,3,4]
a.splice(1,2)  // => [2,3]; a is now [1,4]
a.splice(1,1)  // => [4]; a is now [1]

//when a third argument is provided ,for addding elements 
//But splice adds arrays themselves not the elements ofnthe arrays ,you will see the the commas are added with the elements ,etc
let a6 = [1,2,3,4,5];
a.splice(2,0,"a","b")  // => []; a is now [1,2,"a","b",3,4,5]
a.splice(2,2,[1,2],3)  // => ["a","b"]; a is now [1,2,[1,2],3,3,4,5]



//fill an array
//The first argument to fill() is the value to set array elements to. The
// optional second argument specifies the starting index. If omitted, filling
// starts at index 0. The optional third argument specifies the ending
//index—array elements up to, but not including, this index will be
// filled.
let a7 = new Array(5);   // Start with no elements and length 5
a7.fill(0)               // => [0,0,0,0,0]; fill the array with zeros
a7.fill(9, 1)            // => [0,9,9,9,9]; fill with 9    starting at index 1
a7.fill(8, 2, -1)        // => [0,9,8,8,9]; fill with 8 at indexes 2, 3


//For now i don need copywithin method 


// indexOf() and lastIndexOf() search an array for an element
// with a specified value and return the index of the first such element
// found, or -1 if none is found. indexOf() searches the array from
// beginning to end, and lastIndexOf() searches from end to
// beginning

let a8 = [0,1,2,1,0];   
a8.indexOf(1)       // => 1: a[1] is 1
a8.lastIndexOf(1)   // => 3: a[3] is 1
a8.indexOf(3)       // => -1: no element has value 

// Note that strings have indexOf() and lastIndexOf() methods
//strings also have these methods but dont use  negative endices  as arguments 
//they use the same algorithm as e === operator does


//includes //can etect  a Nan value unlike indexof and its counterpart 
let a9 = [1,true,3,NaN];
a9.includes(true)       // => true     
a9.includes(2)           // => false  
a9.includes(NaN)         // => true   
a9.indexOf(NaN)          // => true   
//it returns true or false and doesnt retur indices 


//sort() method ,by default it sorts according to alphabetical order 
let a33 = ["banana", "cherry", "apple"];
a33.sort(); // a == ["apple", "banana", "cherry"]
 
// To sort an array into some order other than alphabetical, you must pass
// a comparison function as an argument to sort(). This function
// decides which of its two arguments should appear first in the sorted
// array. If the first argument should appear before the second, the
// comparison function should return a number less than zero. If the first
// argument should appear after the second in the sorted array, the
// function should return a number greater than zero. And if the two
// values are equivalent (i.e., if their order is irrelevant), the comparison
// function should return 0. So, for example, to sort array elements into
// numerical rather than alphabetical order, you might do this:
let z = [33, 4, 1111, 222];
z.sort();               // 2 == [1111, 222, 33, 4]; alphabetical order
z.sort(function(a,b) {  // Pass a comparator function
    return a-b;         // Returns < 0, 0, or > 0, depending on order
});                     // a == [4, 33, 222, 1111]; numerical order
z.sort((a,b) => b-a);   // a == [1111, 222, 33, 4]; reverse numerical order
 
//a case sensitive sort 
let y = ["ant", "Bug", "cat", "Dog"];ya.sort();    // a == ["Bug","Dog","ant","cat"]; casesensitive sort
y.sort(function(s,t) {
 let y = s.toLowerCase();
 let r = t.toLowerCase();
 if (y < r) return -1;
 if (y > r) return 1;
 return 0;
 });   // y == ["ant","Bug","cat","Dog"]; case-insensitive sort


 //rearrange method 
let r1 = [1,2,3];
r1.reverse();   // r1 == [3,2,1]

 


