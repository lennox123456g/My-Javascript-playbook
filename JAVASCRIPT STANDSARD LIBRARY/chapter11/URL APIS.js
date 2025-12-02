//js needs to manipulate urls since it is commonly used in browsers 
// The URL class parses URLs and also allows modification (adding
// search parameters or altering paths, for example) of existing URLs.
//also handles escaping and unescaping the various components of the URL 

//The URL class is not part of any ECMAScript standard, but it works in
// Node and all internet browsers other than Internet Explorer. It is
// standardized at https://url.spec.whatwg.org

//we cfreate a url object using thr url constructor  and pass an absolute URL stringa s the argument 
//or pass a relative url as first argument and absolute url that it is relative to as the second argument

//Once you have created the URL object, its various
// properties allow you to query unescaped versions of the various parts
// of the URL:

let url = new URL("https://example.com:8000/path/name? q=term#fragment");
url.href   // => "https://example.com:8000/path/name?q=term#fragment"
 url.origin      // => "https://example.com:8000"
 url.protocol    // => "https:"
 url.host        // => "example.com:8000"
 url.hostname    // => "example.com"
 url.port        // => "8000"
 url.pathname    // => "/path/name"
 url.search      // => "?q=term"
 url.hash        // => "#fragment"

 //URL names can also include user name and password hought rarelly used 
let urls = new URL("ftp://admin:1337!@ftp.example.com/");
 urls.href       // => "ftp://admin:1337!@ftp.example.com/"
 urls.origin     // => "ftp://ftp.example.com"
 urls.username   // => "admin"
 urls.password   // => "1337!"

//The origin property here is a simple combination of the URL
// protocol and host (including the port if one is specified). As such, it is a
// read-only property. But each of the other properties demonstrated in
// the previous example is read/write: you can set any of these properties
// to set the corresponding part of the URL:

let  urli = new URL("https://example.com");  // Start with our server
urli.pathname  = "api/search";  //Add a path to an end point 
urli.search = "q=test";         // Add a query parameter
url.toString()  // => "https://example.com/api/search?q=test"

// One of the important features of the URL class is that it correctly adds
// punctuation and escapes special characters in URLs when that is
// needed:
let urlt = new URL("https://example.com");
urlt.pathname = "path with spaces";
urlt.search = "q=foo#bar";
urlt.pathname  // => "/path%20with%20spaces"
urlt.search    // => "?q=foo%23bar"
urlt.href       // => "https://example.com/path%20with%20spaces?q=foo%23bar"

// The href property in these examples is a special one: reading href is
// equivalent to calling toString(): it reassembles all parts of the
// URL into the canonical string form of the URL. And setting href to a
// new string reruns the URL parser on the new string as if you had called
// the URL() constructor again

// If you want to encode these kinds of name/value pairs into the query
// portion of a URL, then the searchParams property will be more
// useful than the search property. The search property is a
// read/write string that lets you get and set the entire query portion of the
// URL. The searchParams property is a read-only reference to a
// URLSearchParams object, which has an API for getting, setting,
// adding, deleting, and sorting the parameters encoded into the query
// portion of the URL:
let url = new URL("https://example.com/search");
url.search                // => "": no query yet
url.searchParams.append("q", "term"); // Add a search parameter
url.search                // => "?q=term"
url.searchParams.set("q", "x");     // Change the value of   this parameter
url.search              // => "?q=x"              
url.searchParams.get("q")     // => "x": query the   parameter value
url.searchParams.has("q")    // => true: there is a         q parameter
url.searchParams.has("p")             // => false: there is no p parameter
url.searchParams.append("opts", "1"); // Add another search parameter
url.search               // => "?q=x&opts=1"
url.searchParams.append("opts", "&"); // Add another value for same name
url.search               // => "?q=x&opts=1&opts=%26": note escape
url.searchParams.get("opts")          // => "1": the first value
url.searchParams.getAll("opts")       // => ["1", "&"]: all values
url.searchParams.sort();      // Put params in         alphabetical order
url.search          // => "?opts=1&opts=%26&q=x"
url.searchParams.set("opts", "y");    // Change the opts param
url.search                 // => "?opts=y&q=x" 
[...url.searchParams]        // searchParams is iterable ["q", "x"]]
url.searchParams.delete("opts");  // Delete the opts      param
 url.search   // => "?q=x"                  
url.href     // => "https://example.com/search?q=x"
 


 
//The value of the searchParams property is a URLSearchParams
// object. If you want to encode URL parameters into a query string, you
// can create a URLSearchParams object, append parameters, then
// convert it to a string and set it on the search property of a URL:
 let url = new URL("http://example.com");
 let params = new URLSearchParams();
 params.append("q", "term");
 params.append("opts", "exact");
 params.toString()           // => "q=term&opts=exact"
 url.search = params;
 url.href                  // => "http://example.com/?  q=term&opts=exact"
 

 //in ecsaping urls escape and unescap weree used years ago but now they shpouldnt be used 

 //LEGACY FUNCTIONS  //IN CASE I WANT TO USE I WILL RESEARCH MORE ABOUT THERE IMPLEMENTATION 
 //the laternatives are encodeURI() nad decodeURI() and were introduced by EMCAScript  
 //this pair is for the entire url
 //second pair is  encodeURIComponent() and decodeURIComponent()
 //rhis pair is for individual components of teh urui 


 //I WILL ALWAYS USE THE URL CLASS