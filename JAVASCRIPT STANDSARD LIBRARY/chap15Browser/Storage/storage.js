//CLIENT SIDE STORAGE 

//web apps can user browser APIs to store data locally on user computer

//store their the state ,preferenecres so they can pick up for their last visit 
//this servers to give the browser memory

//Pages of one origin cant read data stored by pages fro another site
//But two pages  from sa,e origin can share the  stoage and use it for commmunication mechanism 


// for example.
// Web applications can choose the lifetime of the data they store: data
// can be stored temporarily so that it is retained only until the window
// closes or the browser exits, or it can be saved on the user’s computer
// and stored permanently so that it is available months or years later.

//WEB strorage API for locale storage and session storage 
//It has localStorgae and sessionStorage objects 
// Web Storage is very
// easy to use and is suitable for storing large (but not huge) amounts
// of data.

// Cookies
// Cookies are an old client-side storage mechanism that was designed
// for use by server-side scripts. An awkward JavaScript API makes
// cookies scriptable on the client side, but they’re hard to use and
// suitable only for storing small amounts of textual data. Also, any
//data stored as cookies is always transmitted to the server with every
// HTTP request, even if the data is only of interest to the client.

// IndexedDB
// IndexedDB is an asynchronous API to an object database that
// supports indexing.

// STORAGE, SECURITY, AND PRIVACY
// Web browsers often offer to remember web passwords for you, and they store them safely in
// encrypted form on the device. But none of the forms of client-side data storage described in this
// chapter involve encryption: you should assume that anything your web applications save resides on
// the user’s device in unencrypted form. Stored data is therefore accessible to curious users who share
// access to the device and to malicious software (such as spyware) that exists on the device. For this
// reason, no form of client-side storage should ever be used for passwords, financial account numbers,
// or other similarly sensitive information.
