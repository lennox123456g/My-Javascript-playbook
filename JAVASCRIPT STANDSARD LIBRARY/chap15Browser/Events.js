//client side Js uses asynchronous event driven programming model 

//whenever something i terestig happens  to the document /an elemet in teh document/browser,the web browswr
//generates an event e.g

//the web browser geberates an event when it finishes loading a document //when user moves a  mouse over a hyperlink
//and when a user stdrikes a key on the keyboard 

//so IF the js program cares about an event 
//It regiosters are function that is invoked when 
//that event occurs 

//ALL web APPS folow this ,functions are waaiting for events to happen for them  to be invoked 
//in JS ,any html element can have an event 

//NOTES 
//1.EVENT TYPE 
//This is a string that specifies the event ie mousemove menaing a mouse has moved ,load ,meanng resources have finicshed loadig ,etc 
//2.Target ,,this the object on which the event occurs 
//element like a button ,window  or Document 
//eg click wvent on a button element 

//3. event hanler or istener //tsi a function that resonds to an event 
//it has the event and the targete and APP register their event handlers with the  web browser 

//when halers have been invoked we say the browsers has fired ,triggered or dispatched an event 

///even objects 
//each event has a a correespoding object with properties accoringly 
//like tye and tartgedt  mainly ,one could have coordinates like the mouse 
//thes erae passed to the event handler while assing the evnt as an argument 


///event propagation 
//better to registere a single event handler on the document 
//than individual elements 
//Event caturing and Bubbling 


//Events examples ///events that re secific to 
// input devices like keyboard and mouse
//"mousedown", "mousemove", "mouseup", "touchstart"
//touchmove ,touchend,keydown ,kyeup


//device imdependent  input events 
///click , input even which is an alterative to keydown
///supposrts keyboard input and cut and paste and input methods used for 
//ideographic scripts
// “pointerdown,” “pointermove,” and “pointerup” event types are device-independent
// //alternatives to mouse and touch events. They work for mouse-type
// pointers, for touch screens, and for pen- or stylus-style input as
// well.


//USER interface events 
//on change, focus and submit 
//ob focus wen an ipout field gains keyboard focus
//on change when user canges value displayed by form elemnt
//on submit when user clicks submit button of  a form


//state changes events 
//due to network,document loading ets 
//like load and DOMContentLoaded whuch are foired on widow and Do ument object  and 
//are the most commonly used
//There are are also offline and online events taht are fired by browsers on the 
//window object when the netwrok connectivity changes 
//popstate event used to get the previous state of a browser especially if one presses back 


//API specific events 
//HTML has some specific APIS 
// The HTML <video>
// and <audio> elements define a long list of associated event types
//such as “waiting,” “playing,” “seeking,” “volumechange,” and so
// on, and you can use them to customize media playback.


//REGISTERING EVENT HANDLERS 
//its like registering the functioms that control our events 
//1.we set a property to be the event target (the object or document element )
//2 .The newest
//e pass teh handler(function) to te addEventListener() method of an object or element 

//NOW SETTING THE PROPERTISES (OF COUSRSE THIS P[ART OF REGISTERING ])
//SO WE SET THE PROPERTY OF THE  Eevnt target  to hae the value as the handler function
//event  consist of on keyword before them 

//Example 
//setting the onload property of the window object to a function 
//The function is the event handler and it is invoked when the document loads 
window.onload = function(){//onload property of the window objevct 
    //look for a <form> element
    let form =  document.querySelector("form#shipping");
    //Register an event handler function on the form that willl be invoked 
    //before the form is submitted ,assume the isFormValid() is defined elsewhere
    form.onsubmit = function(event){//when user submits the form 
        if (!isFormValid(this)){//check if form inputs are valid
            event.preventDefault(); //and if not preveent
            //from submission
        }
    }
}

//In the first line we are registering the event handler in the browser 
//so settting the property of the target to the handler
//targets can have one vent hander at a time if not use addEvenListener 


//SETTING EVENT HANDLER ATTRIBUTES 
//instead registering teh event handler to the windoe 
//one can do this on the body of the HTML  as html attributes

//for example 
//<button onclick="console.log('Thank you');">Please 
//Click</button>

// If an HTML event handler attribute contains multiple JavaScript
// statements, you must remember to separate those statements with
// semicolons or break the attribute value across multiple lines.



//When you specify a string of JavaScript code as the value of an HTML
// event handler attribute, the browser converts your string into a function
// that works something like this one:
 
function(event) {
    with(document) {
    with(this.form || {}) {
    with(this) {
        /* your code here */
            }
        }
    }
}
// The event argument means that your handler code can refer to the
// current event object as event. The with statements mean that the
// code of your handler can refer to the properties of the target object, the
// containing <form> (if any), and the containing Document object
// directly, as if they were variables in scope. The with statement is
// forbidden in strict mode (
// §5.6.3), but JavaScript code in HTML
// attributes is never strict. Event handlers defined in this way are
// executed in an environment in which unexpected variables are defined.
// This can be a source of confusing bugs and is a good reason to avoid
// writing event handlers in HTML.


//A2.ADDEVENTLISTENER()
//ANY tergaet like teh window , document  and document elements 
//have the addEventListener method() available for them  which takes three arguments 
//1st Argument is the event type(name of event) and doesnot incluude "on"
//2nd argument is teh function that is invoked when the event occurs 
//3rd argument is optional and it is 


//The following code registers two handlers for the “click” event on a
// <button> element. Note the differences between the two techniques
// used:

//<button id="mybutton"> Click me</>
//<script>
//    let b = document.querySelector("#mybutton");
//    b.onclick = function(){
//        console.log("Thanks for clicking me!")
//    };
//    b.addEventListener("click", () => {
//        console.log("Thanks again!")
//    }</script>)
//<script/>

//Calling addEventListener() with “click” as its first argument
// does not affect the value of the onclick property. In this code, a
// button click will log two messages to the developer console. And if we
// called addEventListener() first and then set onclick, we
// would still log two messages, just in the opposite order. More
// importantly, you can call addEventListener() multiple times to
// register more than one handler function for the same event type on the
// same object. When an event occurs on an object, all of the handlers
// registered for that type of event are invoked in the order in which they
// were registered. Invoking addEventListener() more than once
// on the same object with the same arguments has no effect—the handler
// f//unction remains registered only once, and the repeated invocation
// does not alter the order in which handlers are invoked

//removeEventListener cmn be use to remove an event amd it also takes the same two arguments as event listener 
//takes an optional 3rd argument ass well

//it removes an event handler unction from the object 
//rather than adding it 

//For example, when you get a “mousedown” event, you
// might register temporary event handlers for “mousemove” and
// “mouseup” events so that you can see if the user drags the mouse.
//You’d then deregister these handlers when the “mouseup” event
// arrives.

//code might look  like thsi 
document.removeEventListener("mousedown",handleMouseMove);
document.removeEventListener("mouseup", handleMouseUp);

//if you pass true as thrid argument to addEventListener then you pass true tp removeEventListener() as 3rd attribute as well
//the  3rd optional value is a bollean true or false  or an Object
//if tru ,the handler function(2nd argument will be registered as a capturing event handler )
// will be invoked at a different phase of the event dispatch 


//One can as well make it a capture event handler by passing an object as the 3 argument
//to addEventListener()
//instead of passing a
// single boolean value, you can also pass an object that explicitly
// specifies the options you want:
document.addEventListener("click", handleClick, {//this is te options object
    capture: true, //SET to true set the event handler as capturing event handler //if false or ommitted ,then noncapturing
    once: true,  //set to tru makes the listener be automatically removed when triggered once otehrwise if false never automatically removed 
    passive: true  // it indicates
   // that the event handler will never call preventDefault() to cancel
   // the default action 
});


//If the Options object has a passive property set to true, it indicates
// that the event handler will never call preventDefault() to cancel
// the default action (see 
//§15.2.5). This is particularly important for touch
// events on mobile devices—if event handlers for “touchmove” events
// can prevent the browser’s default scrolling action, then the browser
// cannot implement smooth scrolling. This passive property provides
// a way to register a potentially disruptive event handler of this sort but
// lets the web browser know that it can safely begin its default behavior
// —such as scrolling—while the event handler is running. Smooth
// scrolling is so important for a good user experience that Firefox and
// Chrome make “touchmove” and “mousewheel” events passive by
// default. So if you actually want to register a handler that calls
// preventDefault() for one of these events, you should explicitly
// set the passive property to false.
// You can also pass an Options object to removeEventListener(),
// but the capture property is the only one that is relevant. There is no
// need to specify once or passive when removing a listener, and
// these properties are ignored.

//THE ONLY EXCECPTIONS OF EVENTS THAT DONT BUBBLE ARE 
//FOCUS , BLUR AND SCROLL EVENTS 