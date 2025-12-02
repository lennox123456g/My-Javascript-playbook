
//STREAMING RESPONSE BODIES 
//This is usefuk if there is some processing you want to do 
//on the  chunks of the response of the body as they arrive over the network
//Streaming is useful in showing a progressive bar for user to see prograess of 
//the download 

//the rsponse object is a RedableStream object
//the bodyUsed property will be true indicating that body stream has been read  if . If
// you have already called a response method like text() or json()
// that reads, parses, and returns the body,
//if bodyUsed is false ,then stream has not been read so to read 
//use the getReader() method and call it on responsebody to obtain stream reader object
//then use the read() method of the object to read chunks of text from the stream 


//NOTE 
// The read()
// method returns a Promise that resolves to an object with done and
// value properties. done will be true if the entire body has been read
// or if the stream was closed. And value will either be the next chunk,
// as a Uint8Array, or undefined if there are no more chunks.
// This streaming API is relatively straightforward if you use async and
// await but is surprisingly complex if you attempt to use it with raw
// Promises. 
//Example 15-10 demonstrates the API by defining a
// streamBody() function. Suppose you wanted to download a large
// JSON file and report download progress to the user. You can’t do that
//with the json() method of the Response object, but you could do it
// with the streamBody() function, like this (assuming that an
// updateProgress() function is defined to set the value attribute
// on an HTML <progress> element):

fetch('big.json')
    .then(response => streamBody(response, updateProgress))
    .then(bodyText => JSON.parse(bodyText))
    .then(handleBigJSONObject);


//Implementing the stream body function further 
/**
 * An asynchronous function for streaming the body of a 
Response object
 * obtained from a fetch() request. Pass the Response object as 
the first
 * argument followed by two optional callbacks.
 *
 * If you specify a function as the second argument, that 
reportProgress
 * callback will be called once for each chunk that is 
received. The first
 * argument passed is the total number of bytes received so 
far. The second
 * argument is a number between 0 and 1 specifying how complete 
the download
 * is. If the Response object has no "Content-Length" header, 
however, then
 * this second argument will always be NaN.
 *
 * If you want to process the data in chunks as they arrive, 
specify a
 * function as the third argument. The chunks will be passed, 
as Uint8Array
 * objects, to this processChunk callback.
 *
 * streamBody() returns a Promise that resolves to a string. If 
a processChunk
 * callback was supplied then this string is the concatenation 
of the values
 * returned by that callback. Otherwise the string is the 
concatenation of
 * the chunk values converted to UTF-8 strings.
 */

async function streamBody(response, reportProgress, processChunk){
    //How ,any  btes are we epxpecting or no Nan if no header
    let expectedBtes = parseInt(response.headers.get("Content-Length"));
    let bytesRead = 0;  //How many bytes received so far 
    let reader = response.body.getReader(); //Read bytes with this function
    let decoder = new TextDecoder("utf-8"); //for converting bytes to text
    let body = "" //Text read sofar 
    while(true){
        //loop until we exit below
        let {done, value} = await reader.read(); //Read a chunk
        if (value){ //if we got a bte array 
            if (processChunk){//process the bytes if
                let processed = processChunk(value); //a call back was passed
                if(processsed){
                    body += processed
                }
            }
        } else {//otherwise convert  bytes 
            body += decoder.decode(value, {stream: true}); 
            //to text
        }
        if (reportProgress){  //if a progress call back was
            bytesRead += value.length;  //passed then call it 
            reportProgress(bytesRead, bytesRead/expectedBtes)
        }
        if (done) { //if this is the last chunk
            break;  //exit the loop 
        }
    }
    return body;   //return the body text we accumulated 
}

// This streaming API is new at the time of this writing and is expected to
// evolve. In particular, there are plans to make ReadableStream objects
// asynchronously iterable so that they can be used with for/await
// loops