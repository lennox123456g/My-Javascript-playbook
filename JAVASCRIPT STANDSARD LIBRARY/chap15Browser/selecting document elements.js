//SCRIP[TING DOCUMENTS 
//CLIENT ide js turns static html documents into ineractive web applications
//so the role of js is to script content of the wbpage

//ABOIUT THE DOM
 //How to query or select individual elements from a document.
// How to traverse a document, and how to find the ancestors,
// siblings, and descendants of any document element.
// How to query and set the attributes of document elements.
// How to query, set, and modify the content of a document.
// How to modify the structure of a document by creating,
// inserting, and deleting nodes




//So the document property refers to  the documnet object itself 
// iTalso a has a head and body property thet refere to the head and body tags respectively
//to manipulate an element that is much deeper in teh document ,one has to  selct/obtain the elemnt object
//that refere to that documnet element 


///CSS SELECTORS 
//These are used to describe elements/ ste of elemennts within a docuent
//THye are like the  sql to find an element
//SO THE DOM API uses querySelector and querySelectorAll()
//to find an elemt(s) hthat match a  s[ecified CSS selector

//can match on element name ,id  or class attribute and position within the document
div                     // Any <div> element
//#nav                    // The element with id="nav"
.warning                // Any element with "warning" in its class attribute

//. is for class attribut, # is for id
p[lang="fr"]            // A paragraph written in French: <p lang="fr">
*[name="x"]             // Any element with a name="x" attribute
span.fatal.error        // Any <span> with "fatal" and "error" in its class
span[lang="fr"].warning // Any <span> in French with class "warning"
#log span               // Any <span> descendant of the element with id="log"
#log>span               // Any <span> child of the element with id="log"
body>h1:first-child     // The first <h1> child of the <body> img + p.caption         // A <p> with class "caption" immediately after an <img>
h2 ~ p                  // Any <p> that follows an <h2> and is a sibling of it


//If two selectors are separated by a comma, it means that we’ve selected
// elements that match either one of the selectors:
button, input[type="button"] // All <button> and <input type="button"> elements

//QUERselector() eturns only the first matching element
// Find the document element for the HTML tag with attribute id="spinner"
 let spinner = document.querySelector("#spinner");

//QUERYSELECTORALL()
//returns all matching elements ratjer than just teh first
// Find all Element objects for <h1>, <h2>, and <h3> tags
let titles = document.querySelectorAll("h1, h2, h3");

//learn how to use cosest()
//matches()

//SOME OLD  SELctionmethods can be used 
// getElementById()
// Look up an element by id. The argument is just the id, without
 // the CSS selector prefix #. Similar to document.querySelector("#sect1")
let sect1 = document.getElementById("sect1");

// Look up all elements (such as form checkboxes) that have a name="color"
// attribute. Similar to document.querySelectorAll('* [name="color"]');
let colors = document.getElementsByName("color");

 // Look up all <h1> elements in the document.
 // Similar to document.querySelectorAll("h1")
 let headings = document.getElementsByTagName("h1");

// getElementsByTagName() is also defined on elements.
// Get all <h2> elements within the sect1 element.
 let subheads = sect1.getElementsByTagName("h2");

// Look up all elements that have class "tooltip."
// Similar to document.querySelectorAll(".tooltip")
 let tooltips = document.getElementsByClassName("tooltip");

// Look up all descendants of sect1 that have class "sidebar"
// Similar to sect1.querySelectorAll(".sidebar")
 let sidebars = sect1.getElementsByClassName("sidebar");

 //more research on Nodelists of the methods 

 //I DONT LIKE TEGH TRAVERSE API

 //so Tsese methods just like queryselectorAll() reture
 //a NodeList except  getElementbyId but unlike queryselectorAll()
 //the NodeLists returned by theses methods are live,,the length and the content change as 
 //the document structure changes

  //The return value of querySelectorAll() is not an array of
// Element objects. Instead, it is an array-like object known as a
// NodeList. NodeList objects have a length property and can be
// indexed like arrays, so you can loop over them with a traditional for
// loop. NodeLists are also iterable, so you can use them with for/of
// loops as well. If you want to convert a NodeList into a true array,
// simply pass it to Array.from().
// The NodeList returned by querySelectorAll() will have a
//length property set to 0 if there are not any elements in the document
// that match the specified selector.
// querySelector() and querySelectorAll() are implemented
// by the Element class as well as by the Document class. When invoked
// on an element, these methods will only return elements that are
// descendants of that element.


//USI G THE TRAVERSE API if ine is interested in the documents elements and note the content
//wmbedded with in them  so we  dont want to include text nodes

//parentNode
// This property of an element refers to the parent of the element,
// which will be another Element or a Document object.
// children
// This NodeList contains the Element children of an element, but
//excludes non-Element children like Text nodes (and Comment
// nodes).
// childElementCount
// The number of Element children. Returns the same value as
// children.length.
// firstElementChild, lastElementChild
// These properties refer to the first and last Element children of an
// Element. They are null if the Element has no Element children.
// nextElementSibling, previousElementSibling
// These properties refer to the sibling Elements immediately before
// or immediately after an Element, or null if there is no such
// sibling.
// Using these Element properties, the second child Element of the first
// child Element of the Document can be referred to with either of these
// expressions:
// document.children[0].children[1]
// document.firstElementChild.firstElementChild.nextElementSibli
// ng
// (In a standard HTML document, both of those expressions refer to the
// <body> tag of the document.)


//DOCUMENTS AS TREES OF NODES
// If you want to traverse a document or some portion of a document and
// do not want to ignore the Text nodes, you can use a different set of
// properties defined on all Node objects. This will allow you to see
// Elements, Text nodes, and even Comment nodes (which represent
// HTML comments in the document).
// All Node objects define the following properties:
// parentNode
// The node that is the parent of this one, or null for nodes like the
// Document object that have no parent.
// childNodes
//A read-only NodeList that that contains all children (not just
// Element children) of the node.
// firstChild, lastChild
// The first and last child nodes of a node, or null if the node has no
// children.
// nextSibling, previousSibling
// The next and previous sibling nodes of a node. These properties
// connect nodes in a doubly linked list.
// nodeType
// A number that specifies what kind of node this is. Document nodes
// have value 9. Element nodes have value 1. Text nodes have value
// 3. Comment nodes have value 8.
// nodeValue
// The textual content of a Text or Comment node.
// nodeName
// The HTML tag name of an Element, converted to uppercase.
// Using these Node properties, the second child node of the first child of
// the Document can be referred to with expressions like these:
// document.childNodes[0].childNodes[1]
// document.firstChild.firstChild.nextSibling
// Suppose the document in question is the following:
// <html><head><title>Test</title></head><body>Hello World!
// </body></html>



//ATTRIBUTES OF HTML tags 
//tags concists of  a tag nema and  name/ key value pairs  known as attribute
//the Ellement  class has attributes of getAttrinbutr(),setAttribute(),
//hasAttribute,removeAttribute() methods for querying,
//setting and testing and removing attributes of an element

//But most elements attributes are available as Javascript properties 
//of the HTMLElement objects  implemented by Javascript and its easiers to work
//  with them that way than using getAttribute() and related methods 


//HTML ATTRIBUTES AAS ELEMENT PROPERTIES 
//these propeties mirror  elemnt attributes
//they define attributes like id,title ,lang,dir ,event handlerretc whuch 
//are universal to all attributes but also those specif to some tags 

//Exampple
//To query the URL of an image, for example,
// you can use the src property of the HTMLElement that represents the
// <img> element:
let image = document.querySelector("#main_image");
let url = image.src;       
// The src attribute is the URL of the image
 image.id === "main_image"  // => true; we looked up the image by id

// Similarly, you might set the form-submission attributes of a <form>
// element with code like this:
 let f = document.querySelector("form");      
// First <form> in the document
 f.action = "https://www.example.com/submit"; // Set the URL to submit it to.
 f.method = "POST";                           
// Set the HTTP request type.


//butsome elemnts map o differntly named propertoies like the input 
//which is mirrores do defaultValue property
//which is always set and changes to the value do not affect defalutValue

//HTML attribute names are  not case sensitive but Javascript  property names are 
//from HTML attribute to javascript property ,write in lowercase 
//if more thean oneword, firstletter of scond word is made upercase 
//like defaultChecked, tabIndex 
// but eventhandler properties like onclick remain in lowercase

//Elements whose attribute names  are reserved words  in Javascript 
// for attribute of the label becomes htmlFor ie we add the "html" prefix
//“class” is a reserved word
// in JavaScript, and the very important HTML class attribute is an
// exception to the rule: it becomes className in JavaScript code


//Note that this property-based API for getting and setting attribute
// values does not define any way to remove an attribute from an element.
// In particular, the delete operator cannot be used for this purpose. If
// you need to delete an attribute, use the removeAttribute()
// method.

//THE  CLASS ATTRIBUTE 
//its value is a space separated list of css classes that affect how an element 
//is styled 
//In avascript its available as className since lass
//is a reserved word 

//but class attribute is a list of classes not a single class 
//and it is common in client
//side JavaScript programming to want to add and remove individual
// class names from this list rather than work with the list as a single
// string.

//So  For this reason, Element objects define a classList property that
// allows you to treat the class attribute as a list. The value of the
// classList property is an iterable Array-like object. Although the
// name of the property is classList, it behaves more like a set of
// classes, and defines add(), remove(), contains(), and
// toggle() methods:
// When we want to let the user know that we are busy, we display
// a spinner. To do this we have to remove the "hidden" class and add the
// "animated" class (assuming the stylesheets are configured correctly).
let spinners = document.querySelector("#spinner");
spinners.classList.remove("hidden");
spinners.classList.add("animated");

//15.3.4 until documnet scripting need extra attention 
//when need be,, innerHTML,APPEND,PREPEND(),ETC 


//BASICALLY SCRIPTING THE ELEMENTS TAGS 