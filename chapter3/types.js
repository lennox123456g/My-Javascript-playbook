//the kinds of values that can be represented and manipulated in a programming language are known as value 
//We have primitive types like strings,numbers nad bolleans ,null and undefined 
//and object types
//oject is an unordered  collection of numbered values
//an array is an ordered collection of numbered values
//set object which represents a set of values
//map object which represents mapping keys to value
//Regular expressions type represents textual patterns and enables sophisticated matching, searching, and replacing operations on strings
//Date type represents dates and times and supports rudimentary date arithmetic
//Error and its subtypes represent errors that can arise when executing JavaScript code

//SO FUNCTIONS AND CLASSES IN JAVSCRIPT ARE SPECIALISED KIND OF OBJECTS AND CAN BE MANIPULATED
a.sort();       // The object-oriented version of sort(a)

//ONL OBJECT have methods, primitive strings appear to have them ,,null undefined cant have methods invoked on them
//OBJECT TYPES ARE MUTABLE AND THE PRIMITIVE TYPES ARE IMMUTABLE

//Numbers  64 bit floating format
//integer literals and
//  floating point literals [digits][.digits][(E|e)[(+|-)]digits]

//separators in floating point literals
 let billion = 1_000_000_000;   // Underscore as a thousands separator.
 let bytes = 0x89_AB_CD_EF;     // As a bytes separator.
 let bits = 0b0001_1101_0111;   // As a nibble separator.
 let fraction = 0.123_456_789;  // Works in the fractional part, too

//MODULO
//  % FOR REMAINDER AFTER DIVISION

//** for exponentiation

//STRING LITERALS
//enclosed with (' or " or `). the back tiks 
//strings are 16 bit values

//THE BACK TICK(`) ALLOW javascript expressions to be embedded with in the string literal
//ES5 used backslash for multi line code
//and \n to new line
// A string representing 2 lines written on one line:
 'two\nlines'
 // A one-line string written on 3 lines:
 "one\
 long\
 line"

//in ES6, when we use a backtick,we can write mulitines without using those
// A two-line string written on two lines:
 `the newline character at the end of this line
 is included literally in this string`


//\' for an apostrophe
'You\'re right, it can\'t be a quote'

//Regular Expressions 

//Boolean Values 
//These Represent truth or falsehood
// Boolean values have a toString() method that you can use to convert them to the strings
//Finally, the unary ! operator performs the Boolean NOToperation


//js control strucures like if/else statements
if ((x === 0 && y === 0) || !(z ===0)){
    //x and y are both 0 or z is non zero
};

//null is usually used to indicate the absence of a value fo numbers , strings and objects
// undefined value represents a deeper kind of absence.
// It is the valueof variables that have not been initialized and the value you get when
//you query the value of an object property or array element that does not
// //exist. or returning the value of a function tht has not been given parameters 
//nu;ll and undefined can be usedd interchangeably


// I consider undefined to represent a system-level, unexpected, or
// error-like absence of value and null to represent a program-level,
// normal, or expected absence of value. I avoid using null and
// undefined when I can, but if I need to assign one of these values to
// a variable or property or pass or return one of these values to or from a
// function, I usually use null. Some programmers strive to avoid null
// entirely and use undefined in its place wherever they can.