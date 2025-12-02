//NOTIFICATIONS AND MESSAGE 

// The WebSocket API is a simple interface to a complex and powerful
// network protocol. 

//They allow javascript code in the browser to easily exchange
//text and binary messages with a server  
// As with Server-Sent Events, the client must establish the connection, but once
// the connection is established, the server can asynchronously send
// messages to the client. Unlike SSE, binary messages are supported, and
// messages can be sent in both directions, not just from server to client.


//send() to send messages over a web socket 
//Receiving message 
//To receive messages from a server over a WebSocket, register an event
// handler for “message” events, either by setting the onmessage
// property of the WebSocket object, or by calling
// addEventListener(). The object associated with a “message”
// event is a MessageEvent instance with a data property that contains
// the server’s message. If the server sent UTF-8 encoded text, then
// event.data will be a string containing that text.

//RESEARCH ABOUT THE STRUCTURED CLONE ALGORITHM


//PROTOCOL NEGOTIATION

//The WebSocket protocol enables the exchange of text and binary
// messages, but says nothing at all about the structure or meaning of
// those messages. Applications that use WebSockets must build their
// own communication protocol on top of this simple message-exchange
// mechanism. The use of wss:// URLs helps with this: each URL will
// typically have its own rules for how messages are to be exchanged. If
// you write code to connect to
// wss://example.com/stockticker, then you probably know
// that you will be receiving messages about stock prices.

// Protocols tend to evolve, however. If a hypothetical stock quotation
// protocol is updated, you can define a new URL and connect to the
// updated service as wss://example.com/stockticker/v2.
// URL-based versioning is not always sufficient, however. With
// complex protocols that have evolved over time, you may end up with
// deployed servers that support multiple versions of the protocol and
// deployed clients that support a different set of protocol versions.


// Anticipating this situation, the WebSocket protocol and API include an
// application-level protocol negotiation feature. When you call the
// WebSocket() constructor, the wss:// URL is the first argument,
// but you can also pass an array of strings as the second argument. If you
// do this, you are specifying a list of application protocols that you know
// how to handle and asking the server to pick one. During the connection
// process, the server will choose one of the protocols (or will fail with an
// error if it does not support any of the client’s options). Once the
// connection has been established, the protocol property of the
// WebSocket object specifies which protocol version the server chose.
