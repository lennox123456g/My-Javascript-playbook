//there is one global object per browser window or tab 
//and all the js code in that window shares these object unless he code is running 
//in worker heads 
//regardless of therir number 

//and if ne script defines a property on thta global obejct ,these property is then available/visible 
//to all other scriots as well

//It is in this global objct that  JS standard library 
//is defined 
//the ParseInt() function, MathObject,set class,etc are defined here
//It also contains the main entry points of various
//web APIS 

//for example 
// For example, the document property represents
// the currently displayed document, the fetch() method makes HTTP
// network requests, and the Audio() constructor allows JavaScript
// programs to play sounds.

//It  defines built-in types and functions 
//2.represents the current web browser window 
//3.ghas a history() method to get the windows browsim history 
//4.innerwidth which holds windows width in pixels 
//one of its proprrties is wnamed window whose value is the window object itlself 
//so This means that you can simply type window to refer to the
// global object in your client-side code. When using window-specific
// features, it is often a good idea to include a window. prefix:
// window.innerWidth is clearer than innerWidth, for example