//machine learning models, scientific simulations,etc
//are compute bound and run continuously without pause until they compute their result 


//But most real world  programs are asynchronous so they have to stop for a while to wait for data to arrive or for an event to occur 
//javascript programs in the web browser are event driven  so they wait for user to tap/do anything 
//and javascript based servers wait for client requests to 
//occur over a network before they do anything 


//THE  3 FEATURES THAT MAKE IT POSSIBLE 
//1.Promises
//These are objects that represent not-yet-available result of an asynchronous opertaions 
//2.the async and await keywords help us structure our promise  code as if it were synchronous 
//3.the for/await loop helps us to work with streams of asynchronous events 
//using simple loops that appear to be synchronous 


//Asynchronous programmi ng works with callbacks 
//these are functions that write  and then pass other ufunctions 
//the passed function then invokes them(calls back) when some event(asynchronous) occurs 

//Exampes of asynchronomy 
//1 Timers 
setTimeout(checkForUpdates, 60000);
//the first argument checkForUpdates is a function and the second is a time interval in milliseconds 
//so that function will be called hypothetically after that time 

//so checkForUpdates() is a callback function which the program might define and setTimeout()
//is the function is the function we call to register the callback function and specify under
//  what asynchronous conditions it should be invoked 


//setTimeout() calls the specified callback function one time,
// passing no arguments, and then forgets about it. If you are writing a
// function that really does check for updates, you probably want it to run
// repeatedly. You can do this by using setInterval() instead of
// setTimeout():


//call checkForUpdates in one minute again every minute after that 
let updateIntervalId = setInterval(checkForUpdates, 60000);
// setInterval() returns a value that we can use to stop the 
//repeated  invocations by calling clearInterval(). (Similarly, 
//setTimeout() returns a value that you can pass to clearTimeout())

function stopCheckingForUpdates(){
    clearInterval(updateIntervalId);
}