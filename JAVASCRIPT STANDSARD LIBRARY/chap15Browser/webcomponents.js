//  html has done great work here 
//mordern UIs dont use the traditional input and butoon  tags 
// Web developers are able to
// make it work, but only by using CSS and JavaScript to augment the
// appearance and behavior of basic HTML tags.

//rules 
//1.They are defined in javascript
//they are modules and included in HTML like this 
<script type="module" src="components/search-box.js"></script>
//They define there own HTML tag names with -(HYPHEN) as an important restriction
// To use a web component, just use its tag in
// your HTML file
//like this:
// <search-box placeholder="Search..."></search-box>

//they can have atributes but they should be documented and it should tell the supportred attributes 
//cant be defined with self closing tags </search-box>
//so they must include both opening and closing tag 

//so a component can take on childre or not 
//somen get through named slots to shthese children 

//<search-box>
//  <img src="images/search-icon.png" slot="left"/>
//  <img src="images/cancel-icon.png" slot="right"/>
// </search-box>

// The slot attribute is an extension to HTML that it is used to specify
// which children should go where. The slot names—“left” and “right” in
// this example—are defined by the web component. If the component
//you are using supports slots, that fact should be included in its
// documentation.

//Modules are loaded after the document is parsed as if 
//they had a defffered tag 


//You may remember from the
// beginning of this chapter that modules are loaded after document
// content is parsed, as if they had a deferred tag. So this means that a
// web browser will typically parse and render tags like <search-box>
// before it has run the code that will tell it what a <search-box> is.
// This is normal when using web components. HTML parsers in web
// browsers are flexible and very forgiving about input that they do not
// understand. When they encounter a web component tag before that
// component has been defined, they add a generic HTMLElement to the
// DOM tree even though they do not know what to do with it. Later,
// when the custom element is defined, the generic element is “upgraded”
// so that it looks and behaves as desired.
// If a web component has children, then those children will probably be
// displayed incorrectly before the component is defined. You can use this

// CSS to keep web components hidden until they are defined:
 /*
 * Make the <search-box> component invisible before it is 
defined.
 * And try to duplicate its eventual layout and size so that 
nearby
 * content does not move when it becomes defined.
 */
 search-box:not(:defined) {
 opacity:0;
 display: inline-block;
width: 300px;
 height: 50px;
 }

// Like regular HTML elements, web components can be used in
// JavaScript. If you include a <search-box> tag in your web page,
// then you can obtain a reference to it with querySelector() and an
// appropriate CSS selector, just as you would for any other HTML tag.
// Generally, it only makes sense to do this after the module that defines
// the component has run, so be careful when querying web components
// that you do not do so too early. Web component implementations
// typically (but this is not a requirement) define a JavaScript property for
// each HTML attribute they support. And, like HTML elements, they
// may also define useful methods. Once again, the documentation for the
// web component you are using should specify what properties and
// methods are available to your JavaScript code.
// Now that you know how to use web components, the next three
// sections cover the three web browser features that allow us to
// implement them

//BROWSER FEATURES THAT ALLOW IMPLEMENTATION OF COMPONENTS 
//1.THE TEMPLATE TAG which is used together with documentFragment 
//2. Custom Elements 
//The second web browser feature that enables web components is
// “custom elements”: the ability to associate a JavaScript class with an
// HTML tag name so that any such tags in the document are
// automatically turned into instances of the class in the DOM tree. 

//The customElements.define() method takes a web component tag
// name as its first argument (remember that the tag name must include a
// hyphen) and a subclass of HTMLElement as its second argument. Any
// existing elements in the document with that tag name are “upgraded” to
// newly created instances of the class. And if the browser parses any
// HTML in the future, it will automatically create an instance of the class
// for each of the tags it encounters.
// The class passed to customElements.define() should extend
// HTMLElement and not a more specific type like
// HTMLButtonElement. Recall from 4
// Chapter 9 that when a JavaScript
// class extends another class, the constructor function must call
// super() before it uses the this keyword, so if the custom element
// class has a constructor, it should call super() (with no arguments)
// before doing anything else.
//The browser will automatically invoke certain “lifecycle methods” of a
// custom element class. The connectedCallback() method is
// invoked when an instance of the custom element is inserted into the
// document, and many elements use this method to perform
// initialization. There is also a disconnectedCallback() method
// invoked when (and if) the element is removed from the document,
// though this is less often used.
// If a custom element class defines a static observedAttributes
// property whose value is an array of attribute names, and if any of the
// named attributes are set (or changed) on an instance of the custom
//element, the browser will invoke the
// attributeChangedCallback() method, passing the attribute
// name, its old value, and its new value. This callback can take whatever
// steps are necessary to update the component based on its attribute
// values.
// Custom element classes can also define whatever other properties and
// methods they want to. Commonly, they will define getter and setter
// methods that make the element’s attributes available as JavaScript
// properties.

//<p>
// The document has one marble: <inline-circle></inline
//circle>.
//  The HTML parser instantiates two more marbles:
//  <inline-circle diameter="1.2em" color="blue"></inline
//circle>
//  <inline-circle diameter=".6em" color="gold"></inline
//circle>.
//  How many marbles does the document contain now?
// </p>

 // We can implement this <inline-circle> custom element with the code shown 

//THE INLINE CIRCLR CUSTOM ELEMNET 

customElements.define("inline-circle", class InlineCircle
    extends HTMLElement {
        //The broser calls this methhod when an <inline-circle> element
        //is inserted into the document.There is also a 
        //disconnectedCallback()
        //that we dont need in this example 
        connectedCallback(){
            //set the styles needd to create circles 
            this.style.display = "inline-block";
            this.style.borderRadius = "50%";
            this.style.border = "solid black 1px";
            this.style.transform = "translateY(10%)";
            // If there is not already a size defined, set a default size
            // that is based on the current font size.
            if (!this.style.width) {
                this.style.width = "0.8em";
                this.style.height = "0.8em";
        }

        }
        // The static observedAttributes property specifies which attributes
    // we want to be notified about changes to. (We use a getter here since
    // we can only use "static" with methods.)
    static get observedAttributes() { return ["diameter", 
"color"]; }
    // This callback is invoked when one of the attributes listed above
    // changes, either when the custom element is first parsed, or later.
    attributeChangedCallback(name, oldValue, newValue) {
        switch(name) {
        case "diameter":
            // If the diameter attribute changes, update the size styles
            this.style.width = newValue;
            this.style.height = newValue;
            break;
        case "color":
            // If the color attribute changes, update the color styles
            this.style.backgroundColor = newValue;
            break;
        }
    }
    // Define JavaScript properties that correspond to the element's
    // attributes. These getters and setters just get and set the underlying
    // attributes. If a JavaScript property is set, that sets the attribute
    // which triggers a call to attributeChangedCallback() which updates
     // the element styles.
    get diameter() { return this.getAttribute("diameter"); }
    set diameter(diameter) { this.setAttribute("diameter", 
    diameter); }
    get color() { return this.getAttribute("color"); }
    set color(color) { this.setAttribute("color", color); }
    }
)
//this ustom example is not well ENCAPSULATED 

//3.shadow DOM  
//whose tags are gusets in the light DOM

//Shadow DOM allows a “shadow root” to be attached to a custom
// element (and also to a <div>, <span>, <body>, <article>,
// <main>, <nav>, <header>, <footer>, <section>, <p>,
// <blockquote>, <aside>, or <h1> through <h6> element) known
// as a “shadow host.” Shadow host elements, like all HTML elements,
// are already the root of a normal DOM tree of descendant elements and
// text nodes. A shadow root is the root of another, more private, tree of
// descendant elements that sprouts from the shadow host and can be
// thought of as a distinct minidocument.

//more research  on these three topics for compotienisation
//page 825 has the example 