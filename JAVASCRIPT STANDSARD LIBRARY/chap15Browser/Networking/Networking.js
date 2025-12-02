// network requests are made using HTTP and HTTPS protocols 
//for html file , images,scripts and styleshits ,fonts 
//but also exposes Javascript APIS 


//THE THREEE NETWORK APIS 
//1.THE fetch() method which has a promise based http and hrrps requests
//2.SERVER SENT Events(SSE) This is an event based API for HTTP
//the webserver holds the internet connection open so it send data to client whenever it wants
//3.Web sockets 
//with this one serevers and clients can send  and receive messages from each other in  a way is 
//similart to TCP

//FETCH()
//1.call fetch and pass ur
//2.get response object  adn provide a callback 
//get the body and process it the way you wan t


//IN the fetch ,you expect two then calls or two await calls 

///fetch() with then 

fetch("/api/users/current")  //Make an (HHTTP or HTTPS ) GET request 
     .then(response => response.json())//parse its body as a json object 
     .then(currentUser => {
        //Then process taht parsed object 
        displayUserInfo(currentUser);
     });

//ASYNC AWAIT WAY OF THE FETCH 
//this returns plain string rather than json object 
async function isServiceReady(){
    let  response = await fetch ("api/service/status")
    let body = await response.text();
    return body === "ready";
}


