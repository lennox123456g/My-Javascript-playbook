//these help us write promise based code that looks like synchronous code
//that blocks while waiting for network respinses or otehr asynchronous events 
//this reduces on  the complexity of the promise based code 

// As we discussed earlier in the chapter, asynchronous code can’t return
// a value or throw an exception the way that regular synchronous code
// can. And this is why Promises are designed the way the are. The value
// of a fulfilled Promise is like the return value of a synchronous function.
// And the value of a rejected Promise is like a value thrown by a
// synchronous function. This latter similarity is made explicit by the
// naming of the .catch() method. async and await take efficient,
// Promise-based code and hide the Promises so that your asynchronous
// code can be as easy to read and as easy to reason about as inefficient,
// blocking, synchronous code.

//AWAIT EXPRESSIONS 
//Awaiy keywords takes a promise and turs it back as 
// a return value or a thrown exception

//if qe have  apromise p , the expression AWAIT waits until p is settled 
//if p fullfills ,then the value that fullfills p is the same value that fullfills   await  
//if p is rejected ,then rejected value of p is the same rejected value thrown by await 

//we dont use it with thevariable that holds the promise but rather 
//we use await before the function that when invoked return a promise 

let response = await fetch("/api/user/profile"); 
let profile = await response.json()

//It is critical to understand right away that the await keyword does not
// cause your program to block and literally do nothing until the specified
// Promise settles. The code remains asynchronous, and the await
// simply disguises this fact. This means that any code that uses await is
// itself asynchronous


//ANY CODE THAT CONTAINS AWAIT IS ASYNCHRONOUS 

//ASYNC FUNTIONS
//one critical rule: you can only use await keyword within 
//functions that have been declared with async keywornd

//OUR GET HIGHSCORE FUNCTION 
async function getHighScore(){
    let response = await fetch("/api/user/profile");
    let profile = await response.json();
    return profile.highScore;
}


//declarig  a function async means the return value will be a promise 
//even if no promise related code appears in the body

//SO the async function itself returns a promise object 
//so isf at appears to return normally 
//then  the promise object  it returns is the return value 
//that is set to apparent return value  inside it from 
//which is a promise in this case 

//so here the getHighscrore function returns the promise of the profile.highscrore


//And if an async function
// appears to throw an exception, then the Promise object that it returns
// will be rejected with that exception.

//The getHighScore() function is declared async, so it returns a
// Promise. And because it returns a Promise, we can use the await
//keyword with it:
displayHighScore(await getHighScore());

//this is good BUt one has to use await under an aync fuction
//if not deal with it the regular way

getHighScore().then(displayHighScore).catch(console.error);

//You can use the async keyword with any kind of function. It works
// with the function keyword as a statement or as an expression. It
// works with arrow functions and with the method shortcut form in
// classes and object literals.
