//the best way is to use the for/of loop 
let letters = [..."Hello world "]; // an aray of letters 
let string = "";
for (let letter of letters){
    string += letter ;
}
string // => "Hello world"   ..we reassembled the original text 


//knowing the indexes of the array elemnts 
let everyother = "";
for(let [index, letter] of letters.entries()) {
    if (index % 2 === 0) everyother += letter;  // letters at even indexes
}
everyother  // => "Hlowrd"