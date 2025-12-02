//you can think of a map
// as a generalized array in which integer array indexes are replaced with
//arbitrary key values. 


//A Map object represents a set of values known as keys, where each key
// has another value associated with (or “mapped to”) it. In a sense, a map
// is like an array, but instead of using a set of sequential integers as the
// keys, maps allow us to use arbitrary values as “indexes.”

//In my view maps are like objects without a colon to sepearet the key and the value 

//theycan be ctreated with  the Map constructor 
let m = new Map();  // Create a new, empty map
let n = new Map([   // A new map initialized with string keys mapped to numbers
    ["one", 1],
    ["two", 2]
 ]);

 //copying other maps 
let copy = new Map(n); // A new map with the same keys and values as map n
let o = { x: 1, y: 2}; // An object with two properties
let p = new Map(Object.entries(o)); // Same as new map([["x", 1], ["y", 2]])

//we use get() method to get the value associaed with a givejn key 
//set() can be used to add a  new key value pair 
//if set is called with a a key that already exists,you wolll be changhing the value associated with that key 
//has() to check if a value exits 
//delete() to remove a key 
//clear() to remove all key value pairs from the map 


let m = new Map();   // Start with an empty map
m.size               // => 0: empty maps have no keys
m.set("one", 1);     // Map the key "one" to the value 1
m.set("two", 2);     // And the key "two" to the value 2.
m.size               // => 2: the map now has two keys
m.get("two")         // => 2: return the value associated with key "two"
m.get("three")       // => undefined: this key is not in the set
m.set("one", true);  // Change the value associated with an existing key
m.size               // => 2: the size doesn't change
m.has("one")         // => true: the map has a key "one"
m.has(true)          // => false: the map does not have a key true
m.delete("one")      // => true: the key existed and deletion succeeded
m.size               // => 1
m.delete("three")    // => false: failed to delete a nonexistent key
m.clear();           // Remove all keys and values from the map

//the set method can also be chained to add multiple maps other than using an array of arrays 
let m1 = new Map().set("one", 1).set("two", 2).set("three", 3);
m1.size        // => 3
m1.get("two")  // => 2


// And as with the Set class, Map compares
// keys by identity, not by equality, so if you use an object or array as a
// key, it will be considered different from every other object and array,
// even those with exactly the same properties or elements:

let m = new Map();   // Start with an empty map.
m.set({}, 1);        // Map one empty object to the number 1.
m.set({}, 2);        // Map a different empty object to the number 2.
m.size               // => 2: there are two keys in this map
m.get({})             // => undefined: but this empty object is not a key
m.get(m)              // => undefined: same value we'd get if m wasn't a key
m.set(m, undefined); // Map the map itself to the value undefined.
m.has(m)             // => true: m is a key in itself


//we can use a for/of loop to iterate through maps 
 let m = new Map([["x", 1], ["y", 2]]);
 [...m]    // => [["x", 1], ["y", 2]]


for(let [key, value] of m) {
    // On the first iteration, key will be "x" and value will be 1
    // On the second iteration, key will be "y" and value will be 2
}


//to iterate through only keys use keys() method and if only values use values() methid
//entries() returns evrything 
[...m.keys()]     // => ["x", "y"]: just the keys
[...m.values()]   // => [1, 2]: just the values
[...m.entries()]  // => [["x", 1], ["y", 2]]: same as [...m]

//they can also be iterated using the foreach method 


m.forEach((value, key) => {  // note value, key NOT key, value
    // On the first invocation, value will be 1 and key will be "x"
    // On the second invocation, value will be 2 and key will be "y"
});


// It may seem strange that the value parameter comes before the key
// parameter in the code above, since with for/of iteration, the key
// comes first. As noted at the start of this section, you can think of a map
// as a generalized array in which integer array indexes are replaced with
// arbitrary key values. The forEach() method of arrays passes the
// array element first and the array index second, so, by analogy, the
// forEach() method of a map passes the map value first and the map
//key second