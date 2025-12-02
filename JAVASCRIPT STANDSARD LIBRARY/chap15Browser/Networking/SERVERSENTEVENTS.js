//messaging apps ,notifications ,etc
//NOTIFICATION AND MESSAGING 

// A fundamental feature of the HTTP protocol upon which the web is
//built is that clients initiate requests and servers respond to those
// requests. Some web apps find it useful, however, to have their server
// send them notifications when events occur. This does not come
// naturally to HTTP, but the technique that has been devised is for the
// client to make a request to the server, and then neither the client nor the
// server close the connection. When the server has something to tell the
// client about, it writes data to the connection but keeps it open. The
// effect is as if the client makes a network request and the server
// responds in a slow and bursty way with significant pauses between
// bursts of activity. Network connections like this don’t usually stay
// open forever, but if the client detects that the connection has closed, it
// can simply make another request to reopen the connection.

// This technique for allowing servers to send messages to clients is
// surprisingly effective (though it can be expensive on the server side
// because the server must maintain an active connection to all of its
// clients). Because it is a useful programming pattern, client-side
// JavaScript supports it with the EventSource API. To create this kind of
// long-lived request connection to a web server, simply pass a URL to
// the EventSource() constructor. When the server writes (properly
// formatted) data to the connection, the EventSource object translates
// those into events that you can listen for

 let ticker = new EventSource("stockprices.php");
    ticker.addEventListener("bid", (event) => {
    displayNewBid(event.data);
 })

// The event object also has a type property, like all event objects do,
// that specifies the name of the event. The server determines the type of
// the events that are generated. If the server omits an event name in the
// data it writes, then the event type defaults to “message.”
// The Server-Sent Event protocol is straightforward. The client initiates a
// connection to the server (when it creates the EventSource object),
// and the server keeps this connection open. When an event occurs, the
// server writes lines of text to the connection. An event going over the
// wire might look like this, if the comments were omitted:

 event: bid  // sets the type of the event object
 data: GOOG  // sets the data property
 data: 999   // appends a newline and more data
 // a blank line marks the end of the event

// There are some additional details to the protocol that allow events to be
// given IDs and allow a reconnecting client to tell the server what the ID
// of the last event it received was, so that a server can resend any events
// it missed. Those details are invisible on the client side, however, and
// are not discussed here