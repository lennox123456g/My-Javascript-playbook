// In the
// previous section, we implemented a getText() function that made
// an asynchronous HTTP request and passed the body of the HTTP
// response to a specified callback function as a string. Imagine a variant
// of this function, getJSON(), which parses the body of the HTTP
// response as JSON and returns a Promise instead of accepting a callback
// argument. We will implement a getJSON() function later in this
// chapter, but for now, let’s look at how we would use this Promise
//returning utility function:

getJSON(url).then(jsonData => {
    //This is a call back functon that will be asynchronously 
    //invoked with the parsed JSON value when it becomes availble
})

//the then instance method to which our callback 
//function is parsed instead of passing the callback direct to the  getJSON function

//when  the HTTP response arrives ,the body of the response arrives ,
//it is parsed to JSON then the reulting parsed 
//value is passed to the callback function that we passed to then 


//So the then method can be looked at as the callback registration method 
//like the AddEventListener method used to register event handlers in client side javascript 


//But every function invoked with the then is invoked once 

// Suppose you have a function like this to display a user profile

function displayUserProfile(profile) { /* implementation 
omitted */ }

// Here's how you might use that function with a Promise.
// Notice how this line of code reads almost like an English sentence:
 getJSON("/api/user/profile").then(displayUserProfile);