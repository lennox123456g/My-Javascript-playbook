//this is the the fundamental control statement in js 
//it take this format 
if(expression)
     statement
//the parenthesis are a required part of teh expression in if statements     
//if expression is truthy ,sttement is executed ,if it the 
//expression is falsy ,the sttaement is not executed 

//Example 
if (username == null)  //if username is null or undefined 
    username = "John Doe"; //define it 

//or 
//if username is  ull, undefined ,false ,0 ,"", or NaN,give it a new value
if (!username) username = "John Doe";

//javascript reqires a single statemnt after the if 
//key word and parenthised expression,,but yiu cna use a sttaement block to combine multiple sttaements 

if (!adress){
    adress = "";
    message = "Please specify a mailing adress";
}


//if else 
if (expression)
    statement1
else
    statement2
//sttaement 1 i sexecuted if expression is truthy and stattement2 is executed if expression is falsy

//for example 
if (n === 1)
    console.log("You have 1 new message");
else
    console.log(` You have ${n} new messages `)



// The rule in JavaScript (as in most programming languages) is that by
// default an else clause is part of the nearest if statement. To make
// this example less ambiguous and easier to read, understand, maintain,
// and debug, you should use curly braces:

//right
i = j = k;
if (i === j) {
    if (j === k) {
        console.log("i equals k");
    }
 } else {  // What a difference the location of a curly brace makes!
 console.log("i doesn't equal j");
 }

 //wrong
if (i === j)
    if (j === k)
        console.log("i equals k");
else
    console.log("i doesn't equal j");    // WRONG!!



//Many programmers make a habit of enclosing the bodies of if and
// else statements (as well as other compound statements, such as
// while loops) within curly braces, even when the body consists of
// only a single statement. Doing so consistently can prevent the sort of
// problem just shown, and I advise you to adopt this practice. In this
// printed book, I place a premium on keeping example code vertically
// compact, and I do not always follow my own advice on this matter.


//else if
//take multiple expressions 
if (n === 1){
    //execute a codeblock #1 
}else if (n === 2){
    //execute a codeblock # 2
}else if (n === 3){
    //execute a code block #3
} else {
    //if all fails execute block 4
}