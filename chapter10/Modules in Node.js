//Node Exports 


//It is normal tto split programs into as many  files as it seems natural 
//In node each file is an independent module with a private namespace 
// Constants, variables, functions, and classes defined in one file are
// private to that file unless the file exports them.
// And values exported by
// one module are only visible in another module if that module explicitly
// imports them.

//In node , modules import other modules with the require() function 
//and export their public API by setting properties of the Exports object 
//or by replaciing replacing the module.exports object entirely 

///Node always has  aglobal exports object that is always defined 
//so if we want to use a value/ a function that  is private we ,use the exports object exports.functioninewhichvalue/fuctionistobeused 

const sum = (x,y) => x + y//function for calculating mean 
const square = x =>  x * x //function for calculatiing square s


//using the exports object to use the function above 
exports.mean = data => data.reduce(sum)/data.length
exports.stddev = function(d){
    let m = exports.mean(d);
    return Math.sqrt(d.map(x => x - m).map(square).reduce(sum)/(d.length - 1))
};


//Approachh 2
// The default value of module.exports is the same object that
//// exports refers to. In the previous stats module, we could have
// assigned the mean function to module.exports.mean instead of
// exports.mean. Another approach with modules like the stats
// module is to export a single object at the end of the module rather than
// exporting functions one by one as you go:

 // Define all the functions, public and private
 const sums = (x, y) => x + y;
 const squares = x => x * x;
 const mean = data => data.reduce(sums)/data.length;
 const stddev = d => {
 let m = mean(d);
 return Math.sqrt(d.map(x => x - 
m).map(squares).reduce(sums)/(d.length-1));
 };
 // Now export only the public ones
 module.exports = { mean, stddev };