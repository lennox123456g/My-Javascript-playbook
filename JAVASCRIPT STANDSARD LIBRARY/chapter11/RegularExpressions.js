//a rgular expression is an object that describes a eyxtual pattern 
//Javascript has a RegEcp class that represents regular expression
//strings and RegExp have methods tat use treguar expresions
//to perform powerful pattern matching,search and replace functions on text


//They are represenyed by the RegEx object 
//can be created with the RegExp() constructor 
//but mostly created by expression literals within a pair of slash characters 

let pattern = /s$/;

// This line creates a new RegExp object and assigns it to the variable
// pattern. This particular RegExp object matches any string that ends
// with the letter “s.”


//using the constructor 
let patterns = new RegExp("s$");

// /java/ would match any string that contains the substring java 

// Other characters in regular expressions are not matched literally
// but have special significance. For example, the regular expression
// /s$/ contains two characters. The first, “s”, matches itself literally.
// The second, “$”, is a special meta-character that matches the end of a
// string. Thus, this regular expression matches any string that contains
// the letter “s” as its last character