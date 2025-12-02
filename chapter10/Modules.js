//Modules are defined in ES6 using importt and export keywords 
//in node ,they use require() function 

//usig functional programing to write modules 

//defining the stats module 
//here we actually intergrating closure in the functions
const stats = (function(){
    //utility functions private to the module .ie the logic 
    const sum = (x,y) => x + y;
    const square = x => x * x;

    //The public function hat will be exporte ..tis will calculate mea 
    function mean(data){
        return data.reduce(sum)/data.length;
    }
    //A public function that we will export for calculating standard deviation 
    function stddev(data){
        let m = mean(data);
        return Math.sqrt(
            data.map(x => x - m).map(square).reduce(sum)/(data.length - 1)
        );
    }

    //we export the public functions as properties of an object 
    return {mean, stddev};

}());


//Now here is how we can use tye moduole 
stats.mean([1,3,5,7,9])  // =>5 
stats.stddev([1, 3, 5, 7, 9]) //Math.sqrt(10)

// local variables and nested functions declared within
// a function are private to that function. This means that we can use
// immediately invoked function expressions to achieve a kind of
// modularity by leaving the implementation details and utility functions
// hidden within the enclosing function but making the public API of the
// module the return value of the function.

//here the sum and square are local variables and only available to the stats 
//function but the mean and stddev are made public by making them the return values of the stat function


//How code bundling tools implement modules 
// 10.1.1 Automating Closure-Based Modularity
// Note that it is a fairly mechanical process to transform a file of
// JavaScript code into this kind of module by inserting some text at the
// beginning and end of the file. All that is needed is some convention for
// the file of JavaScript code to indicate which values are to be exported
// and which are not.
// Imagine a tool that takes a set of files, wraps the content of each of
// those files within an immediately invoked function expression, keeps
// track of the return value of each function, and concatenates everything
// into one big file. The result might look something like this:
 const modules = {};
 function require(moduleName) { return modules[moduleName]; }
 modules["sets.js"] = (function() {
    const exports = {};
    // The contents of the sets.js file go here:
    //exports.BitSet = class BitSet { ... };
    return exports;
 }());
 modules["stats.js"] = (function() {
    const exports = {};
    // The contents of the stats.js file go here:
const sum = (x, y) => x + y;
 const square = x => x * x;
// exports.mean = function(data) { ... };
// exports.stddev = function(data) { ... };
 return exports;
 }());
// With modules bundled up into a single file like the one shown in the
// preceding example, you can imagine writing code like the following to
// make use of those modules:
 // Get references to the modules (or the module content) that we need
 const stats = require("stats.js");
 const BitSet = require("sets.js").BitSet;
 // Now write code using those modules
 let s = new BitSet(100);
 s.insert(10);
 s.insert(20);
 s.insert(30);
 let average = stats.mean([...s]); // average is 20
// This code is a rough sketch of how code-bundling tools (such as
// webpack and Parcel) for web browsers work, and it’s also a simple
// introduction to the require() function like the one used in Node
// programs.