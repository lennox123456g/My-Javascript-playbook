//Network.js left out the error handling code ,this is the  more robust version 
fetch("/api/users/current")      //Make an (HTTP or HTTPS ) GET request 
    .then(response =>{
        //when we get a response , first check it 
        if (response.ok && //for a succes code  and the expected type 
            response.headers.get("content-Type") === "application/json"){
                return response.json(); //return a promise for the body 
            }  else {
                throw new Error(//or throw an error
                `Unexpected response status 
                ${response.status} or content type`)
            }
        })
    .then(currentUser => {
        //when the  response.json  promise resolves 
        displayUserInfo(currentUser); //do something with the parsed body 
    }) 
    .catch( error => {
        //or if anythig went wrong ,just log the error
        //if the suers browser is offline, fetch() itsef will reject 
        //if the server returns a bad response,then we throw an error above 
        console.log("Error while fetching current user:",error)
    });

//, the ok property of a Response is
// true if status is 200 or any code between 200 and 299 and is
// false for any other code

//iterating iover the header object 
//The Headers object is also iterable if you ever need to do that:
fetch(url).then(response => {
    for(let [name,value] of response.headers) {
    console.log(`${name}: ${value}`);
    }
});
//as long as the headers start arriving,the  etch resolves it promise even when the body hasnt yet 
//you can sample by quesrying it using its has() method and get() for the presence of the header 

//setting request parameters 
//Sometimes you want to pass extra parameters along with the URL
// when you make a request. This can be done by adding name/value
// pairs at the end of a URL after a ?. The URL and URLSearchParams
// classes (which were covered in 
//§11.9) make it easy to construct URLs
// in this form, and the fetch() function accepts URL objects as its
// first argument, so you can include request parameters in a fetch()
// request like this:

async function search(term) {
    let url = new URL("/api/search");
    url.searchParams.set("q", term);
    let response = await fetch(url);
    if (!response.ok) throw new Error(response.statusText);
    let resultsArray = await response.json();
    return resultsArray;
}