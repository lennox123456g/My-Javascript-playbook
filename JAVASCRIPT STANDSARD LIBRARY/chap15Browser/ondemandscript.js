//loading scripts on ddemand 
//one can use the import() or use script tag to load it when it is neeeded

// Asynchronously load and execute a script from a specified URL
 // Returns a Promise that resolves when the script has loaded.
function importScript(url) {
    return new Promise((resolve, reject) => {
    let s = document.createElement("script"); // Create a <script> element
    s.onload = () => { resolve(); };     // Resolve promise when loaded
    s.onerror = (e) => { reject(e); };   //Reject  on failure
    s.src = url;                 //set the  script URL
    document.head.append(s);      //add <script> to document
 });
}

// This importScript() function uses DOM APIs to craete 
//  new <script> tag and add it to the document <head>. And it uses
// event handlers (
// §15.2) to determine when the script has loaded
// successfully or when loading has failed.