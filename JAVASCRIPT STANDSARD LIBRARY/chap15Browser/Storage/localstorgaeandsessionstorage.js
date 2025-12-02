//local storage and session storage are window objects 
//the property value of the stairage object must be strings (MUST REMEMBER)
//local storage persits  and is permanent  and leaes only only when deleted 
//session storage leaves when window closes or a time can be specified 

//LOCAL STORAGE OBJECT 
let personname =  localStorage.username;  //Query a stored value 
if (!personname) {
    personname = prompt("what is your name ?"); //Ask the user a question 
    localStorage.username = personname     // Store the user's response.
}

//removing strorage for bothe local ad sesssion 
//delete operator can be used 
//for/in loop  or Object.keys() to enumerate the properties in the storage object 
// clear() method  can be used to clear all properties 

//ONLY STRINGS ARE USED 
//in case of any kinds of data ,it must be encoded and decoded 
///accordingly 
//if you want to store and retrieve other kinds of data, you’ll
// have to encode and decode it yourself

//if you stoe a number ,it is automatically converted to a string 
//Dont forget to pass it while retrieving it from storage 
localStorage.x = 10;
let x = parseInt(localStorage.x);

//convert a date to a  string when setting, then
//parse it when getting 
localStorage.lastRead = (new Date()).toUTCString();
let lastRead = new Date(Date.parse(localStorage.lastRead))

//JSON makes a convenient encoding for any primitive or data structure 
localStorage.data = JSON.stringify(data); //encode and store 
let data = JSON.parse(localStorage.data) //Retrieve and decode

// localStorage  nad session storage  have scoped to the document origin. As explained in
// “The same-origin policy”, the origin of a document is defined by its
// protocol, hostname, and port. All documents with the same origin share
// the same localStorage/session storage data (regardless of the origin of the scripts
// that actually access localStorage). They can read each other’s
// data, and they can overwrite each other’s data. But documents with
// different origins can never read or overwrite each other’s data (even if
// they’re both running a script from the same third-party server).
// Note that localStorage is also scoped by browser implementation.
// If you visit a site using Firefox and then visit again using Chrome (for
// example), any data stored during the first visit will not be accessible
// during the second visit.

// But sessionStorage is also scoped on
// a per-window basis. If a user has two browser tabs displaying
// documents from the same origin, those two tabs have separate
// sessionStorage data: the scripts running in one tab cannot read or
// overwrite the data written by scripts in the other tab, even if both tabs
// are visiting exactly the same page and are running exactly the same
// scripts.


//stoage events are share to all pages from same origin by the browser when local storage changes 

// Register a handler for “storage” events either by setting
// window.onstorage or by calling
// window.addEventListener() with event type “storage”.
//The event object associated with a “storage” event has some important
// properties

// key
// The name or key of the item that was set or removed. If the
// clear() method was called, this property will be null.

// newValue
// Holds the new value of the item, if there is one. If
// removeItem() was called, this property will not be present.

// oldValue
// Holds the old value of an existing item that changed or was deleted.
// If a new property (with no old value) is added, then this property
// will not be present in the event object.

// storageArea
// The Storage object that changed. This is usually the
// localStorage object.

// url
// The URL (as a string) of the document whose script made this
// storage change


// BIG NOTE 
// Note that localStorage and the “storage” event can serve as a
// broadcast mechanism by which a browser sends a message to all
// windows that are currently visiting the same website. If a user requests
// that a website stop performing animations, for example, the site might
// store that preference in localStorage so that it can honor it in
// future visits. And by storing the preference, it generates an event that
//allows other windows displaying the same site to honor the request as
// well.
//As another example, imagine a web-based image-editing application
// that allows the user to display tool palettes in separate windows. When
// the user selects a tool, the application uses localStorage to save
// the current state and to generate a notification to other windows that a
// new tool has been selected.


//COOKIES  are automaitically transmitted between the browser and webserver
//A cookie is a small amount of named data stored by the web browser
// and associated with a particular web page or website. Cookies were
// designed for server-side programming, and at the lowest level, they are
// implemented as an extension to the HTTP protocol. Cookie data is
// automatically transmitted between the web browser and web server, so
// server-side scripts can read and write cookie values that are stored on
// the client. This section demonstrates how client-side scripts can also
// manipulate cookies using the cookie property of the Document
// object


//There are
// no methods involved: cookies are queried, set, and deleted by reading
//and writing the cookie property of the Document object using
// specially formatted strings. The lifetime and scope of each cookie can
// be individually specified with cookie attributes. These attributes are
// also specified with specially formatted strings set on the same cookie
// property

//THERE IS A DOCUMENT.COOKIE PROPERTY worth checking out 
//, it returns a string that contains all the cookies that apply to the current document


//READING COOKIES 
// The string is a list of name/value pairs separated from each other by a
// semicolon and a space. The cookie value is just the value itself and
// does not include any of the attributes that may be associated with that
// cookie. (We’ll talk about attributes next.) In order to make use of the
// document.cookie property, you must typically call the split()
// method to break it into individual name/value pairs.


// Once you have extracted the value of a cookie from the cookie
// property, you must interpret that value based on whatever format or
// encoding was used by the cookie’s creator. You might, for example,
// pass the cookie value to decodeURIComponent() and then to
// JSON.parse().
// The code that follows defines a getCookie() function that parses
// the document.cookie property and returns an object whose
// properties specify the names and values of the document’s cookies:

// Return the document's cookies as a Map object.
 // Assume that cookie values are encoded with encodeURIComponent().
 function getCookies() {
    let cookies = new Map();    // The object we will return
    let all = document.cookie;  // Get all cookies in one big string
    let list = all.split("; "); // Split into individual name/value pairs
    for(let cookie of list) {   // For each cookie in that list
        if (!cookie.includes("=")) continue; // Skip if there is no = sign
        let p = cookie.indexOf("=");         // Find the first = sign
        let name = cookie.substring(0, p);   // Get cookie name
        let value = cookie.substring(p+1);   // Get cookie value
        value = decodeURIComponent(value);   // Decode the value
        cookies.set(name, value);            // Remember cookie name and value
    }
    return cookies;
}


//COOKIE ATTRIBUTES ,lifetime and scope 

//MAX-AGE ATTRIBUTE  FOR lifetime if the cookie 
// If you want a cookie to last beyond a single browsing session,
// you must tell the browser how long (in seconds) you would like it to
// retain the cookie by specifying a max-age attribute.

//cookie visibility by path and DOmain of tghe document 
//this configurable through cookie attributes 
//PATH and DOMAIN

//By default, a cookie is associated with, and accessible to, the web page that created
// it and any other web pages in the same directory or any subdirectories
// of that directory. If the web page example.com/catalog/index.html
// creates a cookie, for example, that cookie is also visible to
// example.com/catalog/order.html and
// example.com/catalog/widgets/index.html, but it is not visible to
// example.com/about.html


// This default visibility behavior is often exactly what you want.
// Sometimes, though, you’ll want to use cookie values throughout a
// website, regardless of which page creates the cookie. For instance, if
// the user enters their mailing address in a form on one page, you may
// want to save that address to use as the default the next time they return
// to the page and also as the default in an entirely unrelated form on
// another page where they are asked to enter a billing address. To allow
// this usage, you specify a path for the cookie. Then, any web page
// from the same web server whose URL begins with the path prefix you
// specified can share the cookie. For example, if a cookie set by
// example.com/catalog/widgets/index.html has its path set to “/catalog”,
// that cookie is also visible to example.com/catalog/order.html. Or, if the
// path is set to “/”, the cookie is visible to any page in the example.com
// domain, giving the cookie a scope like that of localStorage.


//dDOMAIN ATTRIBUTE  FOR  SHARING COOKIES OVER SUBDOMAINS

//By default, cookies are scoped by document origin. Large websites
// may want cookies to be shared across subdomains, however. For
// example, the server at order.example.com may need to read cookie
// values set from catalog.example.com. This is where the domain
// attribute comes in. If a cookie created by a page on
// catalog.example.com sets its path attribute to “/” and its domain
// attribute to “.example.com,” that cookie is available to all web pages
// on catalog.example.com, orders.example.com, and any other server in
// the example.com domain. Note that you cannot set the domain of a
// cookie to a domain other than a parent domain of your server.

 //BOOLEAN ISECURE ATTRIBUTE
// The final cookie attribute is a boolean attribute named secure that
// specifies how cookie values are transmitted over the network. By
// default, cookies are insecure, which means that they are transmitted
// over a normal, insecure HTTP connection. If a cookie is marked
// secure, however, it is transmitted only when the browser and server are
// connected via HTTPS or another secure protocol.


// COOKIE LIMITATIONS
// Cookies are intended for storage of small amounts of data by server-side scripts, and that data is
// transferred to the server each time a relevant URL is requested. The standard that defines cookies
// encourages browser manufacturers to allow unlimited numbers of cookies of unrestricted size but
// does not require browsers to retain more than 300 cookies total, 20 cookies per web server, or 4 KB
// of data per cookie (both name and value count toward this 4 KB limit). In practice, browsers allow
// many more than 300 cookies total, but the 4 KB size limit may still be enforced by some.

//SETTIG COOKIE PROPERTY WITH CURRENT DOCUMENT 
//To associate a transient cookie value with the current document, simply
// set the cookie property to a name=value string. For example:
document.cookie = `version=${encodeURIComponent(document.lastModified)}`;
//IT BECOMES AVAILABLE TO THE DOCUMENT NOW 


// The next time you read the cookie property, the name/value pair you
// stored is included in the list of cookies for the document. Cookie values
// cannot include semicolons, commas, or whitespace. For this reason,
// you may want to use the core JavaScript global function
// encodeURIComponent() to encode the value before storing it in
// the cookie. If you do this, you’ll have to use the corresponding
// decodeURIComponent() function when you read the cookie
// value.

// A cookie written with a simple name/value pair lasts for the current
// web-browsing session but is lost when the user exits the browser. To
// create a cookie that can last across browser sessions, specify its
// lifetime (in seconds) with a max-age attribute. You can do this by
// setting the cookie property to a string of the form: name=value;
// max-age=seconds. The following function sets a cookie with an
// optional max-age attribute:

// Store the name/value pair as a cookie, encoding the value with
 // encodeURIComponent() in order to escape semicolons, commas, and spaces.
 // If daysToLive is a number, set the max-age attribute so that the cookie
 // expires after the specified number of days. Pass 0 to delete a cookie.
function setCookie(name, value, daysToLive=null) {
    let cookie = `${name}=${encodeURIComponent(value)}`;
    if (daysToLive !== null) {
    cookie += `; max-age=${daysToLive*60*60*24}`;
    }
    document.cookie = cookie;
}

//Similarly, you can set the path and domain attributes of a cookie by
// appending strings of the form ;path=value or ;domain=value
// to the string that you set on the document.cookie property. To set
// the secure property, simply append ;secure.
// To change the value of a cookie, set its value again using the same
// name, path, and domain along with the new value. You can change the
// lifetime of a cookie when you change its value by specifying a new
// max-age attribute.
// To delete a cookie, set it again using the same name, path, and domain,
// specifying an arbitrary (or empty) value, and a max-age attribute of
// 0