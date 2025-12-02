//for credentials to come through the headers for authorization
//using a 2 argument version of the fetch()
//first argument ifs the url ,second argument is the object with the credential options 

// Sometimes you need to set headers in your fetch() requests. If
// you’re making web API requests that require credentials, for example,
// then you may need to include an Authorization header that contains
// those credentials. In order to do this, you can use the two-argument
// version of fetch(). As before, the first argument is a string or URL
//object that specifies the URL to fetch. The second argument is an
// object that can provide additional options, including request headers:

let authHeaders = new Headers();
//we used the headers constructor 
//Dont use basic auth unless it is over https 
authHeaders.set("Authorization",`Basic ${btoa(`${username}:${password}`)}`);
fetch("/api/users/", {headers:authHeaders})
     .then(response => response.json())
     //error handling ommitted 
     .then( users  => displayAllUsers(UsersList));


     //NOTE
//There are a number of other options that can be specified in the second
// argument to fetch(), and we’ll see it again later. An alternative to
// passing two arguments to fetch() is to instead pass the same two
// arguments to the Request() constructor and then pass the resulting
// Request object to fetch():
// let request = new Request(url, { headers });
// fetch(request).then(response => ...);

//Otehr methods of the response object 
// json() and text(),
//arrayBuffer()   his is useful when the response contains binary data
//3. Blob   This method returns a Promise that resolves to a Blob object. Blobs
// are not covered in any detail in this book, but the name stands for
// “Binary Large Object,” 
//4.  formData() This method returns a Promise that resolves to a FormData object.
//4 is not frequently used 


