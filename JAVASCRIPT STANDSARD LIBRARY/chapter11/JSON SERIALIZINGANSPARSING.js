//when a program needs to save data or transmit data across a network connection to another program
//it must convert its inmemory data structures into string of bytes or characters that can be saved or transmitted 
//and later saved or  transmitted  and later be parsed to be to restore its in memory data structures 

//this process of convertng data structues into streams of bytes  or characters 
//is known as serialization (marshalling or even pickeling )


//the easiesst way to serialize  is using JSON
//the format uses Javascript objects and array iteral syntax to convrt data structures consisting  of objevcts ad arrays into strings 


//JSON 
//JSON supports primitive numbers and strings
//and also the values true, false, and null, as well as arrays and
// objects built up from those primitive values. JSON does not support
// other JavaScript types like Map, Set, RegExp, Date, or typed arrays.
// Nevertheless, it has proved to be a remarkably versatile data format
//and is in common use even with non-JavaScript-based programs


//SERIALIZATION AND DESERIALIZATION 
JSON.stringify()  // for serialization
JSON.parse()  //for deserialization 


 let o = {s: "", n: 0, a: [true, false, null]};
 let s = JSON.stringify(o);  // s == '{"s":"","n":0,"a": [true,false,null]}'
 let copy = JSON.parse(s);   // copy == {s: "", n: 0, a: [true, false, null]}

//A BIG SAFETY NOTE 
//When data is serialized to JSON format, the result is valid JavaScript source code
// for an expression that evaluates to a copy of the original data structure. If you
// prefix a JSON string with var data = and pass the result to eval(), you’ll
// get a copy of the original data structure assigned to the variable data. You
//should never do this, however, because it is a huge security hole—if an attacker
// could inject arbitrary JavaScript code into a JSON file, they could make your
// program run their code. It is faster and safer to just use JSON.parse() to
// decode JSON-formatted data.
// JSON is sometimes used as a human-readable configuration file format. If you
// find yourself hand-editing a JSON file, note that the JSON format is a very strict
// subset of JavaScript. Comments are not allowed and property names must be
// enclosed in double quotes even when JavaScript would not require this.


// Typically, you pass only a single argument to JSON.stringify()
// and JSON.parse(). Both functions accept an optional second
// argument that allows us to extend the JSON format, and these are
// described next. JSON.stringify() also takes an optional third
// argument that we’ll discuss first. If you would like your JSON
//formatted string to be human-readable (if it is being used as a
// configuration file, for example), then you should pass null as the
// second argument and pass a number or string as the third argument.
// This third argument tells JSON.stringify() that it should format
// the data on multiple indented lines. If the third argument is a number,
// then it will use that number of spaces for each indentation level. If the
// third argument is a string of whitespace (such as '\t'), it will use that
// string for each level of indent.
 let P = {s: "test", n: 0};
 JSON.stringify(P, null, 2)  // => '{\n  "s": "test",\n  "n": 0\n}'
// JSON.parse() ignores whitespace, so passing a third argument to
// JSON.stringify() has no impact on our ability to convert the
//string back into a data structure


//NOTE
// If you need to re-create Date objects (or modify the parsed object in
// any other way), you can pass a “reviver” function as the second
// argument to JSON.parse(). If specified, this “reviver” function is
//invoked once for each primitive value (but not the objects or arrays that
// contain those primitive values) parsed from the input string. 



//so actually when you use toStringify() it calls the toJSON method of that vaue iof it has one 

//Dates as well have it ad can be serialized but whe parsed ,one doesnt get the same date like before 
//so we use the riviver function as the second argument to JSON.parse()
