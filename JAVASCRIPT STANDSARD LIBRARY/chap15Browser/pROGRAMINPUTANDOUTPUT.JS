//THE DIfferent input types 
//the content of the document itself tha Javascript accesses via the DOM API 
//input in form of user events like mose click or html button elements 
//in texte area elements 
//3.the url that is displayed via the document.URL
//4.conetnt of the HTTP "Cookie" request header 
//which is available via the document.Cookie used to maintain sessions 
//THE GREAT GLOBAL NAVIGATOR PROPERTY 
// The global navigator property provides access to
// information about the web browser, the OS it’s running on top
// of, and the capabilities of each. For example,
// navigator.userAgent is a string that identifies the web
// browser, navigator.language is the user’s preferred
//language, and navigator.hardwareConcurrency
// returns the number of logical CPUs available to the web
// browser. Similarly, the global screen property provides
// access to the user’s display size via the screen.width and
// screen.height properties. In a sense, these navigator
// and screen objects are to web browsers what environment
// variables are to Node programs.


// Client-side JavaScript typically produces output, when it needs to, by
// manipulating the HTML document with the DOM API (
// §15.3) or by
// using a higher-level framework such as React or Angular to manipulate
// the document. Client-side code can also use console.log() and
// related methods (
// §11.8) to produce output. But this output is only
//visible in the web developer console, so it is useful when debugging,
// but not for user-visible output.