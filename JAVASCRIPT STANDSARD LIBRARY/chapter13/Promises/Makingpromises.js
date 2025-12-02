//fetch is a promise returning function 
//it is one of the simplest function built in browsers that returns promises 

//getJSON() and wait() are also promise returning functions we created 

///But actually one can create their own promise returning function 
//But it is easy to write promise  returning functions if you have  
//promise returning functions to work with 
//note that we return promises b using .then() method


//So using fetch() as a starting point  to craete getJSON our 
//promise returning function 

function getJSON(url){
    return fetch(url).then(response => response.json)
}
//we passed the resoonse object of the url and it has a json() method that we are leveraging 
//which we return from our callback
//so here we left all the errir handlig to the promise bu reponse()
//it will  return a syntax error of the return value is not json 

//but if thus promise iis fullfilled ,  the getJSON promises fullfills to the same value as the response.json value

//Let’s write another Promise-returning function, this time using// getJSON() as the source of the initial Promise:
function getHighScore() {
    return getJSON("/api/user/profile").then(profile => 
profile.highScore);
}