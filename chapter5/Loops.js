//there are five looping statements in js 
//while , do/while ,for , for/of, and for/await

//while loop
while (expression)
    statement

//with while(true)  na infinite loop can be created
//while loop that counts from 0 to 9
let count = 0;
while (count < 10){
    console.log(count);
    count++;
}

//ehile format
 initialize;
 while(test) {
 statement
 increment;
 }



//do/while loop
//I wont use it


//for loop
//provides  alooping construct that is more convenient than the while statement
//here the initialisation , the test and  the update are three crucial things

for (initialize; test; increment)
    statement

// initialize, test, and increment are three expressions (separated by
// semicolons) that are responsible for initializing, testing, and
// incrementing the loop variable. Putting them all in the first line of the
// loop makes it easy to understand what a for loop is doing and
// prevents mistakes such as forgetting to initialize or increment the loop
// variable.

//Again, this must be an expression with side effects in order to be useful.
// Generally, it is either an assignment expression, or it uses the ++ or --
// operators

//Example
for(let count = 0; count < 10; count++){
    console.log(count);
}

//using a comma for multiole initializations and and increments in js 
let i , j, sum = 0;
for (i =0, j=10; i < 10; i++, j--){
    sum += i * j;
}


//In all our loop examples so far, the loop variable has been numeric.
// This is quite common but is not necessary. The following code uses a
// for loop to traverse a linked list data structure and return the last
// object in the list (i.e., the first object that does not have a next
// property):
function tail(o) {                          // Return the tail of linked list o
    for(; o.next; o = o.next) /* empty */ ; // Traverse while o.next is truthy
    return o;
}
// Note that this code has no initialize expression. Any of the three
//// expressions may be omitted from a for loop, but the two semicolons
//// are required. If you omit the test expression, the loop repeats forever,
//// and for(;;) is another way of writing an infinite loop, like
//// while(true)

//for/of loop
//used for iterable objects like arrrays , sets ,maps,etc

//Example 
let data = [1,2,3,5,6,7,8,9], summ = 0;
for (let element of data){
    summ += element;
}
//sum is 45


//for/of with objects returns an error
let o = {x:1 , y: 2, z:3};
for (let element of o ){//Throws type error because its not iterable
    console.log(element);
}

//SO WE USE THE FOR/IN LOOP or for/OF WITH OBJECT.KEYS() METHOD

let P = {x:1 , y: 2, z:3};
for (let K of Object.keys(p)){
    keys += k;
}
keys //xyz

// This works because Object.keys() returns an array of property
// names for an object, and arrays are iterable with for/of. Note also
// that this iteration of the keys of an object is not live as the array
// example above was—changes to the object o made in the loop body
// will have no effect on the iteration. If you don’t care about the keys of
// an object, you can also iterate through their corresponding values like
// this:

//Iterating through the values

let q = {x:1 , y: 2, z:3};
for (let K of Object.values(q)){
    keys += k;
}
keys //6

//if you want both properties nad values
let pairs = "";
for(let [k,v] of Object.entries(p)){
    pairs += k + v
}
pairs      // "x1y2z3"
// Object.entries() returns an array of arrays, where each inner
// array represents a key/value pair for one property of the object. We use
// destructuring assignment in this code example to unpack those inner
// arrays into two individual variables.

//strings are iterable in ES6
let frequency = {};
for (let letter of "Mississippi"){
    if (frequency[letter]){
        frequency[letter]++;
    } else {
        frquency[letter] = 1;
    }
}
frequency     // => {m: 1, i: 4, s: 4, p: 2}

//FOR/OF WITH SETS AND MAPS
//FOR/OF WITH SET AND MAP
// The built-in ES6 Set and Map classes are iterable. When you iterate a
// Set with for/of, the loop body runs once for each element of the set.
// You could use code like this to print the unique words in a string of
// text:
 let text = "Na na na na na na na na Batman!";
 let wordSet = new Set(text.split(" "));
 let unique = [];
 for(let word of wordSet) {
        unique.push(word);
 }
 unique // => ["Na", "na", "Batman!"]
// Maps are an interesting case because the iterator for a Map object does
// not iterate the Map keys, or the Map values, but key/value pairs. Each
// time through the iteration, the iterator returns an array whose first
// element is a key and whose second element is the corresponding value.
// Given a Map m, you could iterate and destructure its key/value pairs
// like this:
 let m = new Map([[1, "one"]]);
    for(let [key, value] of m) {
    key    // => 1
    value  // => "one"
}

//ASYNCHRONOUS ITERATION WITH FOR/AWAIT
// ES2018 introduces a new kind of iterator, known as an asynchronous
// iterator, and a variant on the for/of loop, known as the
// for/await loop that works with asynchronous iterators.
//You’ll need to read Chapters 12 and 13 in order to understand the
// for/await loop, but here is how it looks in code:

// Read chunks from an asynchronously iterable stream and print them out
async function printStream(stream) {
    for await (let chunk of stream) {
        console.log(chunk);
    }
}


//FOR/IN WORKS WITH ANY OBJECT AND NOT ONLY THE ITERABLE LIKE FOR/OF
for (variable in object)
    statement


for(let p in o){//assign property names of o to variable p
    console.log(0[p])
}

//anotehr example 
let r = { x: 1, y: 2, z: 3 };
let a = [], n = 0;
 for(a[n++] in o) /* empty */;


// I find that a common source of bugs in my own code is the accidental
// use of for/in with arrays when I meant to use for/of. When
// working with arrays, you almost always want to use for/of instead
// of for/in

//The for/in loop does not actually enumerate all properties of an
// object. It does not enumerate properties whose names are symbols.
// And of the properties whose names are strings, it only loops over the
// enumerable properties (see 
//§14.1). The various built-in methods
// defined by core JavaScript are not enumerable. All objects have a
// toString() method, for example, but the for/in loop does not
// enumerate this toString property. In addition to built-in methods,
// many other properties of the built-in objects are non-enumerable. All
// properties and methods defined by your code are enumerable, by
// default. (You can make them non-enumerable using techniques
// explained in 
//§14.1.)
// Enumerable inherited properties (see 
//§6.3.2) are also enumerated by
// the for/in loop. This means that if you use for/in loops and also
// use code that defines properties that are inherited by all objects, then
// your loop may not behave in the way you expect. For this reason, many
// programmers prefer to use a for/of loop with Object.keys()
// instead of a for/in loop.
// If the body of a for/in loop deletes a property that has not yet been
// enumerated, that property will not be enumerated. If the body of the
// loop defines new properties on the object, those properties may or may
// not be enumerated. See 
//§6.6.1 for more information on the order in
// The for/in loop does not actually enumerate all properties of an
// object. It does not enumerate properties whose names are symbols.
// And of the properties whose names are strings, it only loops over the
// enumerable properties (see 
//§14.1). The various built-in methods
// defined by core JavaScript are not enumerable. All objects have a
// toString() method, for example, but the for/in loop does not
// enumerate this toString property. In addition to built-in methods,
// many other properties of the built-in objects are non-enumerable. All
// properties and methods defined by your code are enumerable, by
// default. (You can make them non-enumerable using techniques
// explained in 
//§14.1.)
// Enumerable inherited properties (see 
//§6.3.2) are also enumerated by
// the for/in loop. This means that if you use for/in loops and also
// use code that defines properties that are inherited by all objects, then
// your loop may not behave in the way you expect. For this reason, many
// programmers prefer to use a for/of loop with Object.keys()
// instead of a for/in loop.
// If the body of a for/in loop deletes a property that has not yet been
// enumerated, that property will not be enumerated. If the body of the
// loop defines new properties on the object, those properties may or may
// not be enumerated. See 
//§6.6.1 for more information on the order in
//which for/in enumerates the properties of an object