//client side programs are almost universally event driven 
//rather than certain computations ,we wait for a user to do something 
//and then respond to those actions 

const { version } = require("os");


//for any event  ,event driven javascript programs register a callbackfunction and the web bvrowser invokes tose functions
//thes efunctions are called event handlers / event listeners  and they are rgistered with EventListener()

//Ask a web browser to return an object representing the HTML
//<button> element that matches  this css  selector 
let okay = document.querySelector('#confirmUpdatingDialogbutton.okay');
//now set a call back function to be invoked when the user clicks on that button 
okay.addEventListener('click', applyUpdate);

// In this example, applyUpdate() is a hypothetical callback function
// that we assume is implemented somewhere else. The call to
// document.querySelector() returns an object that represents a
// single specified element in the web page. We call
// addEventListener() on that element to register our callback.
// Then the first argument to addEventListener() is a string that
// specifies the kind of event we’re interested in—a mouse click or
// touchscreen tap, in this case. If the user clicks or taps on that specific
// element of the web page, then the browser will invoke our
// applyUpdate() callback function, passing an object that includes
//details (such as the time and the mouse pointer coordinates) about the
// event

//2.NETWORK EVENTS 
//FETCHIng froma web browser 
function getCurrentVersionNumber(versionCallback){ // Note callback argument
    // Make a scripted HTTP request to a backend version API
    let request = new XMLHttpRequest();
    request.open("GET","http://www.example.com/api/version");
    request.send();

    //Register a calll back that will be called when the request arrives 
    request.onload  = function(){
        if (request.status === 200){
            // If HTTP status is good, get version number and call callback.
            let currentVersion = parseFloat(request.responseText);
            versionCallback(null, currentVersion);
        } else {
            // Otherwise report an error to the callback
            versionCallback(response.statusText, null);
        }
    };
    //Register another callback which will be invoked for network errors 
     request.onerror = request.ontimeout = function(e) {
        versionCallback(e.type, null);
    };
}

//Client-side JavaScript code can use the XMLHttpRequest class plus
// callback functions to make HTTP requests and asynchronously handle
// the server’s response when it arrives. The
// getCurrentVersionNumber() function defined here (we can
// imagine that it is used by the hypothetical checkForUpdates()
// function we discussed in 
//§13.1.1) makes an HTTP request and defines
// event handlers that will be invoked when the server’s response is
// received or when a timeout or other error causes the request to fail.
// Notice that the code example above does not call
// addEventListener() as our previous example did. For most web
// APIs (including this one), event handlers can be defined by invoking
// addEventListener() on the object generating the event and
// passing the name of the event of interest along with the callback
// function. Typically, though, you can also register a single event listener
// by assigning it directly to a property of the object. That is what we do
// in this example code, assigning functions to the onload, onerror,
// and ontimeout properties. By convention, event listener properties
// like these always have names that begin with on.
// addEventListener() is the more flexible technique because it
// allows for multiple event handlers. But in cases where you are sure that
// no other code will need to register a listener for the same object and
// event type, it can be simpler to simply set the appropriate property to
// your callback.
// Another thing to note about the getCurrentVersionNumber()
// function in this example code is that, because it makes an
// asynchronous request, it cannot synchronously return the value (the
//current version number) that the caller is interested in. Instead, the
// caller passes a callback function, which is invoked when the result is
// ready or when an error occurs. In this case, the caller supplies a
// callback function that expects two arguments. If the XMLHttpRequest
// works correctly, then getCurrentVersionNumber() invokes the
// callback with a null first argument and the version number as the
// second argument. Or, if an error occurs, then
// getCurrentVersionNumber() invokes the callback with error
// details in the first argument and null as the second argument.