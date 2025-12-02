//we use the throw and catch statements 
//so we use instances of the error class or a subclass
//using the error object helps  display a stack trace that shows where the error was  created from 
//and not only whrre  the throw statement throws it

//the throw statement alone would show the errotr but not tell you where it was crfeated 
//so debugging would be hard 

//so you create the object before throwing it with throw new Error()

//ERROR OBJECTS 
//have two properties 
//1.Message
//2.Name

//and the toString() method 
// for error objects created with Error() the name property is always error 
//


//node adds a stack property 

//Error() is the error baseclass
//subclasses used to show certain errors 
//Eval Error,syntaxError,TypeError,URIError,ParseError

//you can actually always add any properties ontop of message and names when ypou are using a sub class 

//eg if you are writing a parse error  ypu would add a  line and column properties that specify the
// exact location of the parsing failure 
//Or if you are working with HTTP
// requests, you might want to define an HTTPError class that has a
// status property that holds the HTTP status code (such as 404 or 500)
// of the failed request


//EXAMPLE HTTP ERROR 
class HTTPError extends Error{
    constructor(status, statusText, url){
        super(`${status} ${statusText}: ${url}`);
        this.status = status;
        this.statusText = statusText;
        this.url = url;
    }
    get name(){return "HTTPrror";}

}
let error = new HTTPError(404, "Not Found", "http://example.com");
error.status //404
//error.message   //"404 Not Found":http://example.com/"
 error.name          // => "HTTPError"