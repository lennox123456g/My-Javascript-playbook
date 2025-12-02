//Promises are a core language feature that simplifies asynchronous programming 
//A promise is an object that represents the result of an asynchronous computation


//the result may or may not be ready and there is no way to 
//synchronously get results of a promise 
//and it can only be asked to call a call back function when the result is ready 


//SO they are a different way of working with call backs 

//callback-based asynchronous programmming becomes end sup in callbacks nested under call backs and becomes 
//un readable and yet make error hanlding and propagation back to the intiator of the asynchronous operation hard 

//But promises help us write simpler code tht is readable 
//and reason about and they also make error error handling easy since they have a standardised way to handle errors 
//and have a way for errors to propagate correctly through a chain of promises 

//The cannot be used torepresent repeated asynchronous functions  like those of setInterval() and they are simply not designed to do this 
//  but can be use to replace those of setTimeout() which do not have repeated calls of the callback funcction

//But inside a fuction thst does that ,we can look for a callback 
//that is not being called multiple times and replace it with  a promise 