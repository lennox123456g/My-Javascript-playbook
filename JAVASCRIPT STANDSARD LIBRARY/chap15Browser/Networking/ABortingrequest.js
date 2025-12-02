// to abort a request when a user presses cancel 
//cause the user clicked a Cancel button or the
// request is taking too long. The fetch API allows requests to be aborted
// using the AbortController and AbortSignal classes. (These classes
// define a generic abort mechanism suitable for use by other APIs as
// well.)

//If you want to have the option of aborting a fetch() request, then
// create an AbortController object before starting the request. The
// signal property of the controller object is an AbortSignal object.
// Pass this signal object as the value of the signal property of the
//options object that you pass to fetch(). Having done that, you can
// call the abort() method of the controller object to abort the request,
// which will cause any Promise objects related to the fetch request to
// reject with an exception.

// Here is an example of using the AbortController mechanism to enforce
// a timeout for fetch requests:

//This function is like fetch() but it adds support for a timeout 
//property in the options object and aborts the fetch if it is not complete
//with in the number of milliseconds specified by thet property 

function fetchWithTimeout(url, options = {}){
    if (options.timeout){ //i the timeout property exists and is nonzero
        let controller = new AbortController(); //create a new controller
        options.signal = controller.signal; //set the signal prperty 
        //ste a timer that will send the aboort signal after 
        //the specified 
        //number of milliseconds  have passed .Note that we never cancel
        //this imer.Calling abort() after the fetch is complete has no effefct
        setTimeout(() => {controller.abort();}, options.timeout);
        
        //Now just perform a normal fetch 
        return fetch(url, options)
    }
}

// We’ve seen that an Options object can be passed as the second
// argument to fetch() (or as the second argument to the Request()
//constructor) to specify the request method, request headers, and request
// body. It supports a number of other options as well, including these:

//cache,etc make more research



