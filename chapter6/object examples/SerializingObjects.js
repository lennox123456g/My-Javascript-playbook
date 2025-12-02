//process of converting an objects state to a string from whic it cn=can lay later be stored 
//we use JSON.stringify() and JSON.parse() which serialize and restore Javascript objects 



//they use the JSON data interchange format 
let o = { x:1 , y: {z:[false,null, ""]}};
let s = JSON.stringify(o); //s = '{"X":1 , "y":{"z":[false,null,""]}}' ..tirngified
let p = JSON.parse(s) ;  //p == {x:1, y:{z:[false,null, ""]}} //retsored to normal


///If a property value cannot be serialized, that property is simply omitted from the stringified output.