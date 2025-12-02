//Location proprty belongs to teh location object of the 
//window and the document 
//and represents the current url of the document in the window 
//and has an API for loading new documnets in the window 


//THE LOCATION OBJECT IS LIKE THE URL OBJECT 
//one can use properties likre protocolhostname,port and  path to acces the different parts of 
// the url,, they also have the toString() and href methods 


//The LOcation  objet has hash propery and search property 
//hash retruen the ashed identifier 
//while  search property returns protion of url that starts with a question mark

//They can be used in js run web pages 

//te URL has a searchParams proprrty bthat return parsed search property 
//but the search property lacks this 

//so we can  use it in windows.location by passing 
//window.location to the url object 
let url = new URL(window.location);
let query = url.searchParams.get("q");
let numResults = parseInt(url.searchParams.get("n") || "10");

//browsers also define document.url which is a strimg of the url
//window.location
//document.location


//a strig assigne to window.location or document.location is  is interpreted as a url
//and the browser loads it 
window.location = "http://www.oreilly.com";  //Go but some books 
//a url relative to the first one 
document.location = "page2.html";  //oad the next page 

//FRgment identifiers   for scrolling to that element to point on the page 
location ="#top";   //jump to the top of the document 
// As a special case, the fragment identifier #top makes the browser jump to the start of the
// document (assuming no element has an id="top" attribute):
//

//LOADING NEW DOCUMENTS 
document.location.path = "pages/3.html"; //Load a new page 
document.location.hash = "TOC"   ///scroll to the table of contents 
location.search = "?page="  + (page+1); //Reload with new query string 

//LOADING NEW PAGE  NBY PASSING A NEW STRING USING assign() method of the locatoyion object 
location.assign()  //but its not interesting 

//REPLACE()  method vital in what page we want to land on when one presser back in teh browser 
// The replace() method of the Location object, on the other hand, is
// quite useful. When you pass a string to replace(), it is interpreted
// as a URL and causes the browser to load a new page, just as
// assign() does. The difference is that replace() replaces the
// current document in the browser’s history. If a script in document A
// sets the location property or calls assign() to load document B
// and then the user clicks the Back button, the browser will go back to
// document A. If you use replace() instead, then document A is
// erased from the browser’s history, and when the user clicks the Back
// button, the browser returns to whatever document was displayed before]


//When a script unconditionally loads a new document, the replace()
// method is a better choice than assign(). Otherwise, the Back button
// would take the browser back to the original document, and the same
// script would again load the new document. Suppose you have a
// JavaScript-enhanced version of your page and a static version that does
// not use JavaScript. If you determine that the user’s browser does not
// support the web platform APIs that you want to use, you could use
// location.replace() to load the static version:
 // If the browser does not support the JavaScript APIs we 
need,
 // redirect to a static page that does not use JavaScript.
 if (!isBrowserSupported()) 
    location.replace("staticpage.html");
// Notice that the URL passed to replace() is a relative one. Relative
// URLs are interpreted relative to the page in which they appear, just as
// they would be if they were used in a hyperlink.
// In addition to the assign() and replace() methods, the Location
// object also defines reload(), which simply makes the browser
// reload the document
// document 


///BROWSING HISTORY 
//The browser has  ahistory object that has a history property 
//the history object models the  browsing history of 
//a window as a list of browsing states  and documents 
//the lenth property of this object species number of elemnts in that list

//It has the back() and forward() methods 
// that behave like browsers back anf forward buttons 
//and make the broeser move  one step F or B  in the history
//THERE ID  go() METHOD THAT Takkes a integer argument  and can 
// skip any number of of  pages in the history list 

history.go(-2);  //go back 2,  like clicking the BackButton 
history.go(0); //Another way to reaload the current page 



//The History object described here dates back to the early days of the
// web when documents were passive and all computation was performed
// on the server. Today, web applications often generate or load content
// dynamically and display new application states without actually
// loading new documents. Applications like these must perform their
// own history management if they want the user to be able to use the
// Back and Forward buttons (or the equivalent gestures) to navigate from
// one application state to another in an intuitive way. There are two ways
// to accomplish this, described in the next two sections

//so like WEB APPS NEED THis 


//HISTORY MANAGEMENT WITH HASHCHANGE 
//location.hash always sets the document idenntifier on elemnt that we always scroll to 
//But it doesnt always have to have an element id ,
//It can as well be set to a string  as long as no elemnt 
//has that string as its id  ,so the browser will never scroll 

//SO SETTING THE LOCATION.HASH UPDATES THE URL DISPLAYED IN THE LOCATION BAR AND ADDS AN ENTRY INTO THE BROWSERS HISTORY

// 15.10.3 History Management with hashchange
//  Events
// Whenever the fragment identifier of the document changes,
// the browser fires a “hashchange” event on the Window object.
// If you set location.hash explictly, a “hashchange” event
// is fired. And, as we’ve mentioned, this change to the Location
// object creates a new entry in the browser’s browsing history.
// So if the user now clicks the Back button, the browser will
// return to its previous URL before you set location.hash.
// But this means that the fragment identifier has changed again,
// so another “hashchange” event is fired in this case. This means
// that as long as you can create a unique fragment identifier for
// each possible state of your application, “hashchange” events
// will notify you if the user moves backward and forward
// though their browsing history.

//NOTE 
// To use this history management mechanism, you’ll need to be able to
// encode the state information necessary to render a “page” of your
// application into a relatively short string of text that is suitable for use as
// a fragment identifier. And you’ll need to write a function to convert
// page state into a string and another function to parse the string and re
//create the page state it represents.
//Once you have written those functions, the rest is easy. Define a
// window.onhashchange function (or register a “hashchange”
// listener with addEventListener()) that reads
// location.hash, converts that string into a representation of your
// application state, and then takes whatever actions are necessary to
// display that new application state.


//2.USING PUSHSTATE FOR HISTORY MANAGEMENT 

//It is based on history.pushState and popstate event
//The second technique for managing history is somewhat more complex
// but is less of a hack than the “hashchange” event. This more robust
// history-management technique is based on the
// history.pushState() method and the “popstate” event. When a
// web app enters a new state, it calls history.pushState() to add
// an object representing the state to the browser’s history. If the user then
// clicks the Back button, the browser fires a “popstate” event with a copy
// of that saved state object, and the app uses that object to re-create its
// previous state. In addition to the saved state object, applications can
// also save a URL with each state, which is important if you want users
// to be able to bookmark and share links to the internal states of the app.


// The first argument to pushState() is an object that contains all the
// state information necessary to restore the current state of the document.
// This object is saved using HTML’s structured clone algorithm, which
// is more versatile than JSON.stringify() and can support Map,
// Set, and Date objects as well as typed arrays and ArrayBuffers.
//The second argument was intended to be a title string for the state, but
// most browsers do not support it, and you should just pass an empty
// string. The third argument is an optional URL that will be displayed in
// the location bar immediately and also if the user returns to this state via
// Back and Forward buttons. Relative URLs are resolved against the
// current location of the document. Associating a URL with each state
// allows the user to bookmark internal states of your application.
// Remember, though, that if the user saves a bookmark and then visits it
// a day later, you won’t get a “popstate” event about that visit: you’ll
// have to restore your application state by parsing the URL.

// In addition to the pushState() method, the History object also
// defines replaceState(), which takes the same arguments but
// replaces the current history state instead of adding a new state to the
// browsing history. When an application that uses pushState() is
// first loaded, it is often a good idea to call replaceState() to
//define a state object for this initial state of the application.
// When the user navigates to saved history states using the Back or
// Forward buttons, the browser fires a “popstate” event on the Window
// object. The event object associated with the event has a property
// named state, which contains a copy (another structured clone) of the
// state object you passed to pushState().


//EXAMPLE HISTORY MANAGEMENT.HTML
