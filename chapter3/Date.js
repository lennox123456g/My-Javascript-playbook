//JavaScript defines a simple Date class for representing and
//manipulating the numbers that represent dates and times. JavaScript
//Dates are objects, but they also have a numeric representation as a
//timestamp that specifies the number of elapsed milliseconds since
//January 1, 1970:
let timestamp = Date.now();  // The current time as a timestamp (a number).
let now = new Date();        // The current time as a Date object.
let ms = now.getTime();      // Convert to a millisecond timestamp.
let iso = now.toISOString(); // Convert to a string in standard format.
//The Date class and its methods are covered in detail in will see Date objects again in 
