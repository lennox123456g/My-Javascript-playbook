//just as explained scripsts that are par of the program
//referenced or in the anotehr file  share the same 
//global object  which guves them the underlying Document objecrs 
//representing the HTML document they are used in 
//Additionally scripts that a re not modules share the same namesp[ace

//the js code in a <irame>  has a different global object 
//and different document object 
//but is the html that cponatins the i fram is run( if conteanier and the contained document)
//are run on the same server ,code in one document can interact with the code in the other, and you
//can treat them as two interacting parts of a single program,

//so tehre is  the javascript run first/loading whoch is the first phase 
//the it executes and handles events  second his is the secod phase 

//FIRST PHASE TAKES LIKE A SECOND 
///one the document is loaded ,teh event driven phase lasts for as long as the document is displayed by the web browser 


//so if the script is to participate in the first phase ,it must have registered atleast one event handler 
// or other callback functions that will be  invoked asynchronously

//so in this event driven second phase ,the web browser invokes event handler functions and other callbacks in response 
// to events that ocur asynchronously

//EVENT HANDLERS CAN BE TRIGGERED BY MOUSECLICKS, KEYSTROKES,ETC
//BUT MAY ASLO BE BY RESOURCE LOADIND,ELAPSED TIME,OR ERRORS IN JAVASCRIPT CODE


//NOTE 
//THE DOMContentLoaded and load event handler are very vital
//they are the first events that occur during the event driven phase 
//DOMContentLoaded  is triggered when Html content has been  completely 
//loaded and parsed 
//while load is triggered when exterenal resourvces like images are also fuully loaded 

//so most hs programs can use these events to triggere whatever the program  has 
//to do and can be used to registere other event handlers \



//CLIENT-SIDE JAVASCRIPT TIMELINE
// We’ve already seen that JavaScript programs begin in a script
//execution phase and then transition to an event-handling phase. These
// two phases can be further broken down into the following steps:

// 1. The web browser creates a Document object and begins
// parsing the web page, adding Element objects and Text nodes
// to the document as it parses HTML elements and their textual
// content. The document.readyState property has the
// value “loading” at this stage.
//
// 2. When the HTML parser encounters a <script> tag that
// does not have any of the async, defer, or
// type="module" attributes, it adds that script tag to the
// document and then executes the script. The script is executed
// synchronously, and the HTML parser pauses while the script
// downloads (if necessary) and runs. A script like this can use
// document.write() to insert text into the input stream,
// and that text will become part of the document when the
// parser resumes. A script like this often simply defines
// functions and registers event handlers for later use, but it can
// traverse and manipulate the document tree as it exists at that
// time. That is, non-module scripts that do not have an async
// or defer attribute can see their own <script> tag and
//document content that comes before it.

// 3. When the parser encounters a <script> element that has the
// async attribute set, it begins downloading the script text (and
// if the script is a module, it also recursively downloads all of
// the script’s dependencies) and continues parsing the
// document. The script will be executed as soon as possible after
// it has downloaded, but the parser does not stop and wait for it
// to download. Asynchronous scripts must not use the
// document.write() method. They can see their own
// <script> tag and all document content that comes before it,
// and may or may not have access to additional document
// content.

// 4. When the document is completely parsed, the
// document.readyState property changes to “interactive.”

// 5. Any scripts that had the defer attribute set (along with any
// module scripts that do not have an async attribute) are
// executed in the order in which they appeared in the document.
// Async scripts may also be executed at this time. Deferred
// scripts have access to the complete document and they must
// not use the document.write() method.

// 6. The browser fires a “DOMContentLoaded” event on the
// Document object. This marks the transition from synchronous
// script-execution phase to the asynchronous, event-driven
// phase of program execution. Note, however, that there may
// still be async scripts that have not yet executed at this point.

// 7. The document is completely parsed at this point, but the
// browser may still be waiting for additional content, such as
// images, to load. When all such content finishes loading, and
// when all async scripts have loaded and executed, the
// document.readyState property changes to “complete”
// and the web browser fires a “load” event on the Window
//object.

// 8. From this point on, event handlers are invoked asynchronously
// in response to user input events, network events, timer
// expirations, and so on.

