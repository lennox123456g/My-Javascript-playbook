//Node modules call other modules by calling the require function 
//the argument to the require function is the modelr to be imported 
//and the return value is whatevere (function,class, or object that the module exports)


//for system built in modules,modes installed via package manageers onto system   and moduless that ship with node ,,we dont use the / which would be sort of showing a path 
 // These modules are built in to Node
 const fs = require("fs");           // The built-in filesystem module
 const http = require("http");  // The built-in HTTP   module
// The Express HTTP server framework is a third-party module.
 // It is not part of Node but has been installed locally
 const express = require("express");


 //But for modules written by us  we use the absolute or relatove paths 
//When you want to import a module of your own code, the module
// name should be the path to the file that contains that code, relative to
// the current module’s file. It is legal to use absolute paths that begin
// with a / character, but typically, when importing modules that are part
// of your own program, the module names will begin with ./ or
// sometimes ../ to indicate that they are relative to the current directory or
// the parent directory. For example:
 const stats = require('./stats.js');
 const BitSet = require('./utils/bitset.js');
// (You can also omit the .js suffix on the files you’re importing and
// Node will still find the files, but it is common to see these file
// extensions explicitly included.)


// When a module exports just a single function or class, all you have to
// do is require it. When a module exports an object with multiple
// properties, you have a choice: you can import the entire object, or just
// import the specific properties (using destructuring assignment) of the
//object that you plan to use. Compare these two approaches:

// Import the entire stats object, with all of its functions
 const stats = require('./stats.js');

 // We've got more functions than we need, but they're neatly
 // organized into a convenient "stats" namespace.
 let average = stats.mean(data);


 // Alternatively, we can use idiomatic destructuring assignment to import
 // exactly the functions we want directly into the local namespace:
 const { stddev } = require('./stats.js');
 // This is nice and succinct, though we lose a bit of context
 // without the 'stats' prefix as a namspace for the stddev() function.
 let sd = stddev(data);



//people used to ise this until javasscript got its own standard module syntax, so developers now use import and export statements 
