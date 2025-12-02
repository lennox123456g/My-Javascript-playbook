//the this value of event handlers 
//arguments 
//return value os the handler 

//EVENTS are always invoked in order of their registaration


//A registered event handler is invoked automatically 
//byt the browser 

//argumets 
//type,target,currentTarget,timeStamp
//isTrusted  test if browser dispatched the evnt or the js code dispatce dthe evnt 

// Specific kinds of events have additional properties. Mouse and pointer
//events, for example, have clientX and clientY properties that
// specify the window coordinates at which the event occurred.

//THIS KEY WORD IN EVENTHANDLERS 
//They are invoked as methods of of teh object on which they are  defined 
//SO the THIS key word referes to the object on which 
//teh handler is registered 
//so this is their target value

//RETURN VALUE 
// For mordern Javascript 
// They should return a value 

//return values are normally in old code but 
// \You may see event handlers that return values in older code, and the return
// value is typically a signal to the browser that it should not perform the
// default action associated with the event. If the onclick handler of a
// Submit button in a form returns false, for example, then the web
// browser will not submit the form (usually because the event handler
// determined that the user’s input fails client-side validation).
// The standard and preferred way to prevent the browser from
//performing a default action is to call the preventDefault()
// method (
// §15.2.5) on the Event object.


//Event propagation
//if traget is window object or standalone oject 
//propagation is simple 
//but if the target is Document or document elemet 
//the situaion is complicated 
//

//there is Bubbling 
////event handlers on the document elemen are invoked 
//they then bubble upteh DOM tree // so the vent handlers on parents are invoked asw eel
//then event handlwers registererd on the grand parent are invoked 
//so this continuers until the Document object
//and then to the window object 

//to overcome this .
//ome can register ta single handler on a common 
//ancestor element and handle events threer 

//examp;le is registaering a change handler on a form element instead of change handler  for every element in he form 
//Most events on document elemets bubble

//THE ONLY EXCECPTIONS OF EVENTS THAT DONT BUBBLE ARE ]
//FOCUS , BLUR AND SCROLL EVENTS 

//The “load”
// event on document elements bubbles, but it stops bubbling at the
// Document object and does not propagate on to the Window object


//PHASE SOF EVENT PROPAGATION ARE THREE  IN THIS OREDER
//1.CAPTURING PHASE //we set currnt to true in the option object
//2. INVOKATION OF EVENT HANDLERS OF THE TARGET OBJECT (ie event hadler of teh window/object)
//3. EVENT BUBBLING

//ORder of execution 
//window capturing event andlers first, then oject event capturig handlers then those of the body 
//in that order

// Event capturing provides an opportunity to peek at events before they
// are delivered to their target. A capturing event handler can be used for
// debugging, or it can be used along with the event cancellation
// technique described in the next section to filter events so that the target
// event handlers are never actually invoked. One common use for event
// capturing is handling mouse drags, where mouse motion events need to
// be handled by the object being dragged, not the document elements
//over which it is dragged.

//5 Event Cancellation
// Browsers respond to many user events, even if your code does not:
// when the user clicks the mouse on a hyperlink, the browser follows the
// link. If an HTML text input element has the keyboard focus and the
// user types a key, the browser will enter the user’s input. If the user
// moves their finger across a touch-screen device, the browser scrolls. If
// you register an event handler for events like these, you can prevent the
// browser from performing its default action by invoking the
// preventDefault() method of the event object. (Unless you
// registered the handler with the passive option, which makes
// preventDefault() ineffective.)
// C//anceling the default action associated with an event is only one kind
// of event cancellation. We can also cancel the propagation of events by
// calling the stopPropagation() method of the event object. If
// there are other handlers defined on the same object, the rest of those
// handlers will still be invoked, but no event handlers on any other object
// w//ill be invoked after stopPropagation() is called.
// stopPropagation() works during the capturing phase, at the
// event target itself, and during the bubbling phase.
// stopImmediatePropagation() works like
// stopPropagation(), but it also prevents the invocation of any
// subsequent event handlers registered on the same object.


//CUSTOM EVENTS ABD DISP[ATCHING THEM 
// 15.2.6 Dispatching Custom Events
//Client-side JavaScript’s event API is a relatively powerful one, and you
// can use it to define and dispatch your own events. Suppose, for
// example, that your program periodically needs to perform a long
// calculation or make a network request and that, while this operation is
// pending, other operations are not possible. You want to let the user
// know about this by displaying “spinners” to indicate that the
// application is busy. But the module that is busy should not need to
// know where the spinners should be displayed. Instead, that module
// might just dispatch an event to announce that it is busy and then
// dispatch another event when it is no longer busy. Then, the UI module
// can register event handlers for those events and take whatever UI
// actions are appropriate to notify the user.
// If a JavaScript object has an addEventListener() method, then it
// is an “event target,” and this means it also has a dispatchEvent()
// method. You can create your own event object with the
// CustomEvent() constructor and pass it to dispatchEvent().
// The first argument to CustomEvent() is a string that specifies the
// type of your event, and the second argument is an object that specifies
// the properties of the event object. Set the detail property of this
// object to a string, object, or other value that represents the content of
// your event. If you plan to dispatch your event on a document element
// and want it to bubble up the document tree, add bubbles:true to
// the second argument:

// // Dispatch a custom event so the UI knows we are busy
// document.dispatch]


///OUR CUSTOM EVENT
//Dispatch a custom event so tehat the UI knows we are busy 
document.dispatchEvent( new CustomEvent("busy", {
    detail:true
}));
//perform a network operation 
fetch(url)
.then(handleNetworkResponse)
.catch(handleNetworkError)
.finally(()=>{
    //After the netwrk request has failed or succeded ,
    //dispatch another event to let teh UI know that we are no longer busy
    document.dispatchEvent(new CustomEvent("busy",{
        detail: false
    }));
});


//USING THE CUSOM EVENT
//Elsewhere in your program ,ypu can register a handler for "busy " events 
document.addEventListener("busy", (e)=>{
    if (e.detail){
        showSpinner();
    } else {
        hideSpinner();
    }
});