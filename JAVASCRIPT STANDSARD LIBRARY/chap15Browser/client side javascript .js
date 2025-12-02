//CLIENT SIDE JAVACRIPT THREADING MODEL 

// makes for much simpler programming: you can write code with the
// assurance that two event handlers will never run at the same time. You
// can manipulate document content knowing that no other thread is
// attempting to modify it at the same time, and you never need to worry
// about locks, deadlock, or race conditions when writing JavaScript
// code.

// Single-threaded execution means that web browsers stop responding to
// user input while scripts and event handlers are executing. This places a
// burden on JavaScript programmers: it means that JavaScript scripts and
// event handlers must not run for too long. If a script performs a
// computationally intensive task, it will introduce a delay into document
// loading, and the user will not see the document content until the script
// completes. If an event handler performs a computationally intensive
// task, the browser may become nonresponsive, possibly causing the user
// to think that it has crashed.

// The web platform defines a controlled form of concurrency called a
// “web worker.” A web worker is a background thread for performing
// computationally intensive tasks without freezing the user interface. The
// code that runs in a web worker thread does not have access to
//document content, does not share any state with the main thread or
// with other workers, and can only communicate with the main thread
// and other workers through asynchronous message events, so the
// concurrency is not detectable to the main thread, and web workers do
// not alter the basic single-threaded execution model of JavaScript
// programs. See 
//§15.13 for full details on the web’s safe threading
// mechanism


//MY CONCLUSION 
//large computational tats should be ofefreed 
//to web workers to avoid slowing down the document loadinga nd other 
// activities on the cient side 
