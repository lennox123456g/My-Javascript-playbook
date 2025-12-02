//they used to be declared with var
//now let and const


//To declare a const ant use const instead of let
//the values of constants cant be changed  and any attempt causes TypeError

//In one approach, we use const only for values that must not change. In the other,
// we use const for any value that does not happen to change. I prefer the former
 //approach in my own code.

for(let i = 0, len = data.length; i < len; i++) 
console.log(data[i]);
for(let datum of data) console.log(datum);
for(let property in object) console.log(property);

//In this case, the const declaration is just saying that the value is constant for the duration of one loop iteration:
for(const datum of data) console.log(datum);
for(const property in object) console.log(property);

//SCOPE OF A VARIABLE
//The scope of a variable is the region of your program source code in which it is defined. 
//Block scoped in if/else,functions,classes,for, for/in, for/of loops
//or GLOBAL if defined outsides code blocks