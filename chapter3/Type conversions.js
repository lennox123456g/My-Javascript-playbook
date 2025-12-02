//JavaScript is very flexible about the types of values it requires. We’ve
// seen this for booleans: when JavaScript expects a boolean value, you
// may supply a value of any type, and JavaScript will convert it as
// needed. Some values (“truthy” values) convert to true and others
// (“falsy” values) convert to false. The same is true for other types: if
// JavaScript wants a string, it will convert whatever value you give it to a
// string. If JavaScript wants a number, it will try to convert the value you
//give it to a number (or to NaN if it cannot perform a meaningful
// conversion)

10 + " objects"    // => "10 objects":  Number 10 converts  to a string
"7" * "4"           // => 28: both strings convert to numbers
let c = 1 - "x";    // c == NaN; string "x" can't convert to a number
c + " objects"      // => "NaN objects": NaN converts to string "NaN

//TABLE 3_2 HAS THE CONVERSIONS


// The simplest way to perform an explicit type conversion is to use the
// Boolean(), Number(), and String() functions:
 Number("3")    // => 3
 String(false)  // => "false":  Or use false.toString()
 Boolean([])    // => true

// Any value other than null or undefined has a toString()
// method, and the result of this method is usually the same as that
// returned by the String() function.
// As an aside, note that the Boolean(), Number(), and String()
// functions can also be invoked—with new—as constructor. If you use
// them this way, you’ll get a “wrapper” object that behaves just like a
// primitive boolean, number, or string value. These wrapper objects are a
// historical leftover from the earliest days of JavaScript, and there is
// never really any good reason to use them.


//Use to string()
//to Fixed()
//to Exponential

//When working with financial or scientific data, you may want to
// convert numbers to strings in ways that give you control over the
// number of decimal places or the number of significant digits in the
// output, or you may want to control whether exponential notation is
// used. The Number class defines three methods for these kinds of
// number-to-string conversions. toFixed() converts a number to a
// string with a specified number of digits after the decimal point. It never
// uses exponential notation. toExponential() converts a number to
// a string using exponential notation, with one digit before the decimal
// point and a specified number of digits after the decimal point (which
// means that the number of significant digits is one larger than the value
//you specify). toPrecision() converts a number to a string with the
// number of significant digits you specify. It uses exponential notation if
// the number of significant digits is not large enough to display the entire
// integer portion of the number. Note that all three methods round the
// trailing digits or pad with zeros as appropriate. Consider the following
// examples

let r = 123456.789;  
r.toFixed(0)         // => "123457" 
r.toFixed(2)         // => "123456.79"
r.toFixed(5)         // => "123456.78900"
r.toExponential(1)   // => "1.2e+5"
r.toExponential(3)   // => "1.235e+5"
r.toPrecision(4)     // => "1.235e+5
r.toPrecision(7)     // => "123456.8"
r.toPrecision(10)    // => "123456.7890

//If you pass a string to the Number() conversion function, it attempts
// to parse that string as an integer or floating-point literal. That function
// only works for base-10 integers and does not allow trailing characters
// that are not part of the literal. The parseInt() and
// parseFloat() functions (these are global functions, not methods of
// any class) are more flexible. parseInt() parses only integers, while
// parseFloat() parses both integers and floating-point numbers. If a
// string begins with “0x” or “0X”, parseInt() interprets it as a
// hexadecimal number. Both parseInt() and parseFloat() skip
// leading whitespace, parse as many numeric characters as they can, and
//ignore anything that follows. If the first nonspace character is not part
// of a valid numeric literal, they return NaN


parseInt("3 blind mice")     // => 3
parseFloat(" 3.14 meters")   // => 3.14
parseInt("-12.34")           // => -12
parseInt("0xFF")             // => 255
parseInt("0xff")             // => 255
parseInt("-0XFF")             // => -255
parseFloat(".1")             // => 0.1
parseInt("0.1")              // => 0
parseInt(".1")               // => NaN: integers can't start with "." 
parseFloat("$72.47")          // => NaN: numbers can't startwith "$"


//parseInt() accepts an optional second argument specifying the
// radix (base) of the number to be parsed. Legal values are between 2
// and 36. For example:
parseInt("11", 2)     // => 3: (1*2 + 1)
parseInt("ff", 16)     // => 255: (15*16 + 15)
parseInt("zz", 36)      // => 1295: (35*36 + 35)
parseInt("077", 8)       // => 63: (7*8 + 7)
parseInt("077", 10)   // => 77: (7*10 + 7)



//OBject ro primitive conversions
// prefer-string
// This algorithm returns a primitive value, preferring a string value,
// if a conversion to string is possible.
// prefer-number
// This algorithm returns a primitive value, preferring a number, if
// such a conversion is possible.
// no-preference
// This algorithm expresses no preference about what type of
// primitive value is desired, and classes can define their own
// conversions. Of the built-in JavaScript types, all except Date
// implement this algorithm as prefer-number. The Date class
// implements this algorithm as prefer-string

//prefer string, prefer number and no preference


//toString( and ValueOf)
//All objects inherit two conversion methods that are used by object-to
//primitive conversions, and before we can explain the prefer-string,
// prefer-number, and no-preference conversion algorithms, we have to
// explain these two methods.
// The first method is toString(), and its job is to return a string
// representation of the object. The default toString() method does
// not return a very interesting value (though we’ll find it useful in
// §14.4.3):

 ({x: 1, y: 2}).toString()    
 
// => "[object Object]"
// Many classes define more specific versions of the toString()
// method. The toString() method of the Array class, for example,
// converts each array element to a string and joins the resulting strings
// together with commas in between. The toString() method of the
// Function class converts user-defined functions to strings of JavaScript
// source code. The Date class defines a toString() method that
// returns a human-readable (and JavaScript-parsable) date and time
// string. The RegExp class defines a toString() method that
// converts RegExp objects to a string that looks like a RegExp literal:
// [1,2,3].toString()                  
// => "1,2,3"
 (function(x) { f(x); }).toString()  // => "function(x) { f(x); }"
// /\d+/g.toString()                   // => "/\\d+/g"
 let g = new Date(2020,0,1);
 g.toString()  // => "Wed Jan 01 2020 00:00:00 GMT-0800 (Pacific Standard Time)" 
//The other object conversion function is called valueOf(). The job of
// this method is less well defined: it is supposed to convert an object to a
// primitive value that represents the object, if any such primitive value
// exists. Objects are compound values, and most objects cannot really be
// represented by a single primitive value, so the default valueOf()
// method simply returns the object itself rather than returning a
// primitive. Wrapper classes such as String, Number, and Boolean define
// valueOf() methods that simply return the wrapped primitive value.
// Arrays, functions, and regular expressions simply inherit the default
// method. Calling valueOf() for instances of these types simply
// returns the object itself. The Date class defines a valueOf() method
// that returns the date in its internal representation: the number of
// milliseconds since January 1, 1970:
 let d = new Date(2010, 0, 1);   // January 1, 2010, (Pacific time)
 d.valueOf()                     
// => 1262332800000