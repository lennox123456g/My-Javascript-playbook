//Bult in methods that objects inherit are not enumerable but own propertues are enumeerable 
let o = {x:1 , y:2 , z:3};  //three enumerable own properties 

o.propertyIsEnumerable("toString") //=> False ,not enumerable because thse are built in methods 



for (let p in o){//loop through the properties 
    console.log(p); //prints  x , y and z but not toString
}



//methods tht return an array of aan object without returning nherited non enumerable propeties 
//object.keys()  //returns only  names of enumerable own properties 
//object.getOwnProperty()  returns oly names of tyhe non enumerable own properties as long as they are strings 
//object.getOwnPropertyNames()  returns properties whose names are  symbols whether or not they are enumerable
//object.getOwnPropertySymbols()  returns own property whether or not they are enumerable and both stings and symbols 
//Reflect.ownKeys


//Note, however, that a property will not be enumerated
// if a property by that same name has already been enumerated, or even
// if a non-enumerable property by the same name has already been
// considered
