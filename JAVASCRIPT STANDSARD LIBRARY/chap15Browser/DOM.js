//The Document Object is one of the 
//most import in client-side javascript 

//This object represents the HTML object that 
//is displayed in the web browser 

//NOTE 
//THE DOM Is the API FOR WORKING WITH HTML DOCUMENTS 

//THE DOM API mirroers the tree structure iof html docmuent 
//1.For every tag  in the html document ,ther eis a javascript corresponding Elemnt object 
//2.for every test in the document,there is a corresponding text object 


//HOW ITS ABLE TO BE DONE 
//there is an element class, a text class and the document class which are all subclasses of te Node class 
//which are part of Node objects ,so  we have 
//to understand that node objects are organised into a tree structure that js can query 
//and traverse using the DOM API 

//A node directly above the node is teh parent of tehta node 
// The nodes one level directly below another node are the children of
// that node
//node s at the same leve;l with same parents are siblings 
//set of nodes any number of levels below another node are descendants of that node 
// And the parent, grandparent, and all other
// nodes above a node are the ancestors of that node.


//THE DOM API includes methods for cretaing new element ad text nodes 
// The DOM API includes methods for creating new Element and Text
// nodes, and for inserting them into the document as children of other
// Element objects. There are also methods for moving elements within
// the document and for removing them entirely. While a server-side
// application might produce plain-text output by writing strings with
// console.log(), a client-side JavaScript application can produce
// formatted HTML output by building or manipulating the document tree
// document using the DOM API.
// There is a JavaScript class corresponding to each HTML tag type, and
// each occurrence of the tag in a document is represented by an instance
// of the class. The <body> tag, for example, is represented by an
// instance of HTMLBodyElement, and a <table> tag is represented by
// an instance of HTMLTableElement. The JavaScript element objects
// have properties that correspond to the HTML attributes of the tags. For
// example, instances of HTMLImageElement, which represent <img>
// tags, have a src property that corresponds to the src attribute of the
// tag. The initial value of the src property is the attribute value that
// appears in the HTML tag, and setting this property with JavaScript
// changes the value of the HTML attribute (and causes the browser to
//load and display a new image). Most of the JavaScript element classes
// just mirror the attributes of an HTML tag, but some define additional
// methods. The HTMLAudioElement and HTMLVideoElement classes,
// for example, define methods like play() and pause() for
// controlling playback of audio and video files


//HTMLBodyElement for the body tag 
// HTMLTableElement. for the table tag 
//js also has properties for the different html propoerties 
