//This sectio talks about the lexical structure which is a set of rules that specifies how one writes programs in a certain language
//So this is the lowest level sysntax of a language variable names.comments,literals,unicode,semicolons,eidentifiers and reserved words tc
//it is case sensitive

//commennts 
//single line comment 
/*another commment */
/*
this is a multi line comment 
*/


//lierals 
//This is a data value that appears directly in a program
12                // The number twelve 
1.2               // The number one point two
"hello world"     // A string of text
'Hi'              // Another string
true              // A Boolean value
false             // The other Boolean value
null              // Absence of an object


//Identifirs 
//These are used to name variables,constants ,properties,classesa dn provide labels to certain loops of code
//They must begin with a lletter,_underscore or a dollar sign and subsequent characters can be anything 
//Digits are not allowed as the first character so that JavaScript can easily distinguish identifiers from numbers.)

//Reserved words 
//These are words that cant be used as identifiers  because they are part of js syntax except
//  from, set, and target whic are safe to use and already in common use 
//as      
//const      
//export     
//void
// async   continue   extends    
//while
// await   debugger   false      
//yield
 //case    
//delete     
//catch   do         
//finally    
//get         
//if          
//import      
//null     
//of       
//target   
//this     
//return   throw    
//in          
//for        
//set      
//true     
//instanceof  static   try
// from       
//class   else       
//let         
//function   new         
//super    
//typeof
//switch   var

//some keywords are restricted from muse but might be used in future versions 
// enum  implements  interface  package  private  protected  public

//for historical reasons,argument and eval are not allowed as identifiers in certain circumstances and are best avoided entirely

//Unicode//one can use unicode letters,digits,symbols,ideographs(not emojis) in identifiers
//commonly we use letters and digits but also mathematical symbols and non English languages
const π = 3.14;
const sí = true;

//unicode escape sequences
 let café = 1; // Define a variable using a Unicode character
 caf\u00e9    // => 1; access the variable using an escape sequence
 caf\u{E9}    // => 1; another form of the same escapesequence


 //The version with curly braces was introduced in ES6 to
 //better support Unicode codepoints that require more than 16 bits, such
 //as emoji:
 console.log("\u{1F600}");  // Prints a smiley face emoji

// If you plan to use Unicode characters in your
//JavaScript programs, you should ensure that your editor or some other
//tool performs Unicode normalization of your source code to prevent
//you from ending up with different but visually indistinguishable
//identifiers


//semicolons 
//they show end of statement and separate  statements
//but can be ommited ,even between two statement if they are on different lines  or if next token in program is ending with a curly brace{}
a =3;
b =4;

//can be written as 
a =3; b=4;
//line breaks are not treated as semicolons but it
//usually treats line breaks as semicolons only if it can’t parse the code
//without adding an implicit semicolon.
let a
a
=
3
 console.log(a)

//it interpretes this as 
//let a;  a = 3; console.log(a);


let y = x + f
(a+b).toString()

//is interpreted as 
//let y = x + f(a+b).toString();
// the parentheses on the second line of code can be interpreted as a function invocation of f from the first line
//so semi colons need to be used to separate statements


//KEEPING SEPARATe
//if statement begins with (, [, /,+, or -,,it could be interpreted as continuation of a statement before
//starting with /, +, and - are quite rare in practice,
//statements beginning with ( and [ are not uncommon at all, at least in some styles of JavaScript programming.

//Some programmers like to put
//a defensive semicolon at the beginning of any such statement so that it
//will continue to work correctly even if the statement before it is
//modified and a previously terminating semicolon removed:
let x = 0    // Semicolon omitted here
;[x,x+1,x+2].forEach(console.log) // Defensive ; keeps this statement separate


//EXCEPTION 1
// This means that you must not insert a line break between return,
//break, or continue and the expression that follows the keyword. If
//you do insert a line break, your code is likely to fail in a nonobvious
//way that is difficult to debug
 return
 true;
//JavaScript assumes you meant:
 return; true;
//However, you probably meant:
 return true;

 
//EXCEPTION 2
//++ and −− operators ..CAN  BE PREFIX that appear before an expression OR postfix operators that appear after an expression
//If you want to use either of these operators as postfix operators, they must appear on the
//same line as the expression they apply to.


//EXCEPTION 3