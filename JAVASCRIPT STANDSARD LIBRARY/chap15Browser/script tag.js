//back then they used to specify type="javascript" or type="application/javascript "
//to specify the language used but now it is unnnecessary 
///so the script tag only may  only us the type attribut in these occasion s
//1.To specify that the script is a module 
//To embed data with in a web page withput displaying it



//DECIDING WHEN THE SCRIPT SHOULD RUN 
//1,DEFERRED 
//2.ASYNC 
//3.BOTTOM OF HTML FILE 


//long ago document.write() method  used to inject HTML text into the document
// at the location of the script.
//but this is nolonger a good style 
//but scripts could be run before running the full page since the 
//HTML parser could still run the script to make sure thet it doesnt output any html before it proceeeds with parsing and rendering the  document 

//Defer and async attributes were brought to our rescue
//these are boolean attributes 
//they are only used with the src attribute 
// <script defer src="deferred.js"></script>
// <script async src="async.js"></script>

//Both the defer and async attributes are ways of telling the browser
// that the linked script does not use document.write() to generate
// HTML output, and that the browser, therefore, can continue to parse
// and render the document while downloading the script. 
// 

//The defer
// attribute causes the browser to defer execution of the script until after
// the document has been fully loaded and parsed and is ready to be
// manipulated

//ASYNC
//The async attribute causes the browser to run the script
// as soon as possible but does not block document parsing while the
// script is being downloaded. If a <script> tag has both attributes, the
//async attribute takes precedence.

//ORDER OF EXECUTION 
// Note that deferred scripts run in the order in which they appear in the
// document. Async scripts run as they load, which means that they may
// execute out of order.

// Scripts with the type="module" attribute are, by default, executed
// after the document has loaded, as if they had a defer attribute. You
// can override this default with the async attribute, which will cause
// the code to be executed as soon as the module and all of its
// dependencies have loaded.

//3.ALTERNATIVE 3
//PUTTING THE SCRIPT AT THE BOTTOM OF THE HTML FILE 
// the script can run
// knowing that the document content before it has been parsed and is
// ready to be manipulated
