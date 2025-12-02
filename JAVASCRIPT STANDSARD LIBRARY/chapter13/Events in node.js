//Notice that Node uses an on() method to register
// event listeners instead of addEventListener():

//It has many APIS that use call backs and events 

//for example the API for reading contents of a file is asynchronous and invokes a callback function when the contents of the files have been read 


const fs = require("fs"); //the fs module has has filesystem relate APIs
let options = {//an object told options of iur program 
    //default options would go here 
};
//Read  a configuration file , then call the call back function 
fs.reeadFile("config.json","utf-8",(err, text) =>{
    if (err){
        //if tehre was an error, disply the warning but continue 
        console.warn("couldnot raed configuration file:",err)
    } else {
        //Otherwise parse the files contents and assign to the options object
        Object.assign(options,JSON.parse(text));
    }
    //in either case , we can show start running the program 
    startProgram(options);
})

//note the assign , require and warn keywords on he console methods 

// Node’s fs.readFile() function takes a two-parameter callback as
// its last argument. It reads the specified file asynchronously and then
// invokes the callback. If the file was read successfully, it passes the file
// contents as the second callback argument. If there was an error, it
// passes the error as the first callback argument. In this example, we
// express the callback as an arrow function, which is a succinct and
// natural syntax for this kind of simple operation


//Node also defines a number of event-based APIs. The following
// function shows how to make an HTTP request for the contents of a
// URL in Node. It has two layers of asynchronous code handled with
// event listeners. Notice that Node uses an on() method to register
// event listeners instead of addEventListener():

//TWO LAYERS OF Hnadlind asynchronous code with wit event listeners 

const https = require("https");//getting the https API and assigning it to https variable
//Read the text content of the url and asynchronously pass it to the call back 
function getText(url, callback){
    //start an HTTP GET request for the url
    request = https.get(url);

    //Register a function to handle the "response event"
    request.on("response", response =>{
        //The response event means that response headers have been received 
        let httpStatus = response.statusCode;
        //The body of the HTTP status has not been received yet 
        //so we register   more event handlers to be called when it arrives 
        response.setEncoding("utf-8");  //we are expecting unicode text
        let body = ""  //which we will accumulate here 

        //This event handler will be called if a chunk of the body is ready 
        response.on("end", () => {
            if (httpStatus === 200 ){
                callback(null, body); //Parse response body to the callback
            } else { //otherwise parse an error
                callback(httpStatus, null);
            }
        });
    });
    //We also register an event handler for lower-level network errors
    request.on("error", (err) => {
        callback(err,null);
    })
}