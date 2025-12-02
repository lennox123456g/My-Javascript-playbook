//Javascript Typed arrays are not  technically arrays and 
//Array.isArray() returns false  for them  bbut they implement all the array methods 

//HOW THEY DIFFER FROM  THE NORMAL ARRAYS 
//There elements are all numbers  but unlike the normal numbers 
//typed arrays allow you to specify the  format  (signed and unsigned integers and IEEE-754
// floating point) and size (8 bits to 64 bits) of the numbers to be
//stored in the array.

//2.You must specify its length brfore ccreatng it and the length never change 
//3.Its eleemnts are always intialised to 0 whenever it jis being created 



// Typed arrays and the DataView class give you all the tools you need to
// process binary data and enable you to write JavaScript programs that
// do things like decompressing ZIP files or extracting metadata from
// JPEG files.