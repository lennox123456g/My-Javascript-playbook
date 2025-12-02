// Most often, fetch() is used by web applications to request data from
// their own web server. Requests like these are known as same-origin
//requests because the URL passed to fetch() has the same origin
// (protocol plus hostname plus port) as the document that contains the
// script that is making the request.
// For security reasons, web browsers generally disallow (though there
// are exceptions for images and scripts) cross-origin network requests.
// However, Cross-Origin Resource Sharing, or CORS, enables safe
// cross-origin requests. When fetch() is used with a cross-origin
// URL, the browser adds an “Origin” header to the request (and does not
// allow it to be overridden via the headers property) to notify the web
// server that the request is coming from a document with a different
// origin. If the server responds to the request with an appropriate
// “Access-Control-Allow-Origin” header, then the request proceeds.
// Otherwise, if the server does not explicitly allow the request, then the
// Promise returned by fetch() is rejected.