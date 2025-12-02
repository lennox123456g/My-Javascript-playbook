// SPECIFYING THE REQUEST METHOD AND REQUEST
// BODY
// In each of the fetch() examples shown so far, we have made an
// HTTP (or HTTPS) GET request. If you want to use a different request
// method (such as POST, PUT, or DELETE), simply use the two
//argument version of fetch(), passing an Options object with a
// method parameter:
 fetch(url, { method: "POST" }).then(r => 
        r.json()).then(handleResponse);

// POST and PUT requests typically have a request body containing data
// to be sent to the server. As long as the method property is not set to
//"GET" or "HEAD" (which do not support request bodies), you can
// specify a request body by setting the body property of the Options
// object:
 fetch(url, {
    method: "POST",
    body: "hello world"
 })

// When you specify a request body, the browser automatically adds an
// appropriate “Content-Length” header to the request. When the body is
// a string, as in the preceding example, the browser defaults the
// “Content-Type” header to “text/plain;charset=UTF-8.” You may need
// to override this default if you specify a string body of some more
// specific type such as “text/html” or “application/json”:
 fetch(url, {
    method: "POST",
    headers: new Headers({"Content-Type": 
    "application/json"}),
    body: JSON.stringify(requestBody)
 })

// With POST requests, is it somewhat common to pass a set of
//name/value parameters in the request body (instead of encoding them
// into the query portion of the URL). There are two ways to do this:
//1.USIng URLSearchParams
//2.FormData Object


//