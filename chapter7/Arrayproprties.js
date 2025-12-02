//length  property 
[].length             // => 0: the array has no elements
["a","b","c"].length  // => 3: highest index is 2, length is 3


a = [1,2,3,4,5];     // Start with a 5-element array.
a.length = 3;        // a is now [1,2,3].
a.length = 0;        // Delete all elements.  a is [].
a.length = 5;        // Length is 5, but no elements, like new Array(5)
 


//Adding elements and deleting elements from an array 
let a= [];   //An empty array
a[0] = "zero"; //Adding lemts to the array
a[1] = "one";



//using the push method to add elemnts to an array
let a = [];
a.push("zero")  // Add a value at the end.  a = ["zero"] 
a.push("one", "two");  // Add two more values.  a = ["zero","one", "two"]


//shift() method    removes and returns the first element of the array  reducing the lenh of the array by 1  
//unshift() method  inserts a value at the beginning of the array shiting existing  elemnets tpo higher indexes 
//pop method() removes the lasst element of the array reducing the lengh of the array by 1 
//push method()
//can use the delete operator to delee the elements 

let a= [1,2,3];
delete a[2];    //a now has no elemnt at index 2 
2 in a          //false   no array  index 2 is defined 
a.length        // => 3: delete does not affect array length


//As we saw above, you can also remove elements from the end of an
//array simply by setting the length property to the new desired length.


//splice() is the general-purpose method for inserting,
// deleting, or replacing array elements. It alters the length property
//and shifts array elements to higher or lower indexes as needed.



//using foreach
let uppercase = "";
letters.forEach(letter => {  // Note arrow function syntax here
   uppercase += letter.toUpperCase();
});
 uppercase  // => "HELLO WORLD"



 //using for loop 
 let vowels = ""
 for (let i = 0; i < letters.length ; i ++) {//for each index in the array
    let letter = letters[i]  //get the element at that index 
    if (/[aeiou]/.test(letter)) {         //use a rgular expression test
        vowels += letter;                 //if it is a vowel, remember it
 }
}
vowels  // => "eoo"


 // Save the array length into a local variable
 for(let i = 0, len = letters.length; i < len; i++) {
 // loop body remains the same
 }
 // Iterate backwards from the end of the array to the start
 for(let i = letters.length-1; i >= 0; i--) {
 // loop body remains the same
 }


// These examples assume that the array is dense and that all elements
// contain valid data. If this is not the case, you should test the array
// elements before using them. If you want to skip undefined and
//nonexistent elements, you might write:
 for(let i = 0; i < a.length; i++) {
 if (a[i] === undefined) continue; // Skip undefined + nonexistent elements
 // loop body here
 }
