//so web ages can execute js code on iones local machine which is a security imlicatio 

//to overcome this 
//use AIs on te client side to enable useful we aplications
//reventing malicious code  from reding or altering our data
//compromising our rivacy,scamming me or wasting my time 


//wat JS cant do 
//client side code can plant viruses or delete data on clients computer 
//so they can neither write  or delete files on clients computer

//client side JS can make HTTP request but cannot have general purpose networking capabilitie s


//SAME ORIGIN POLICY
//This comes into lay when when a web page has  <iframe> elements  
//WORTH UNDERSTANDING 
//will look at ut whie expanding many more urls for the website 


//CROSS SITE SCRIPTING 
//hre an attacker injects html tags or scripts into a target website 

//SO IF A website gets data from users 
///1.That data should first be saitized 
//to remove embedded html tags from it 

//This is sample page taht uses javascript to greet the user by name 
<script>
    let name= new URL(document.URL).searchParams.get("name");
    document.querySelector('h1').innerHTML =  "Hello" + name;
</script>

// This two-line script extracts input from the “name” query parameter of
// the document URL. It then uses the DOM API to inject an HTML
// string into the first <h1> tag in the document. This page is intended to
// be invoked with a URL like this:

// http://www.example.com/greet.html?name=David

//1.You can fix the greet.html file shown earlier by replacing
// special HTML characters in the untrusted input string with their
// equivalent HTML entities:
//name = name
// .replace(/&/g, "&amp;")
// .replace(/</g, "&lt;")
// .replace(/>/g, "&gt;")
// .replace(/"/g, "&quot;")
// .replace(/'/g, "&#x27;")
// .replace(/\//g, "&#x2F;")

//2.Another approach to the problem of XSS is to structure your web
// applications so that untrusted content is always displayed in an
// <iframe> with the sandbox attribute set to disable scripting and
// other capabilities.