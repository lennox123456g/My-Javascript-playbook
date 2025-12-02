//Document Geometry and scrolling 
//Geometry is basically positioning of elements i the document 
//relative to the browser window or the document 

//1.there are viewport coordinates(browser cordinates)/postion 
//2.Document coordinates /position 


//There are two different points we can use as the
// coordinate system origin, however: the x and y coordinates of an
// element can be relative to the top-left corner of the document or
// relative to the top-left corner of the viewport in which the document is
// displayed. In top-level windows and tabs, the “viewport” is the portion
// of the browser that actually displays document content: it excludes
// browser “chrome” such as menus, toolbars, and tabs. For documents
// displayed in <iframe> tags, it is the iframe element in the DOM that
// defines the viewport for the nested document. In either case, when we
// talk about the position of an element, we must be clear whether we are
// using document coordinates or viewport coordinates. (Note that
// viewport coordinates are sometimes called “window coordinates.”)

//OVERFLOW PROPERTY OF CSS ALLOWS ELEMENTS TO
//CONTAIN MORE CONTENT THAT THEY CAN DISPLAY
//AND EVERY ELEMENT CAN HAVE ITS OWN SCROLL BARS 

//Elements can have their own
// scrollbars and serve as viewports for the content they contain. The fact
// that the web allows scrolling elements within a scrolling document
// means that it is simply not possible to describe the position of an
// element within the document using a single (x,y) point.


//ABSOLUTE AND RELATIVE 
// When you explicitly position an element using CSS
// position:fixed, the top and left properties are interpreted in
// viewport coordinates. If you use position:relative, the element
// is positioned relative to where it would have been if it didn’t have the
// position property set. If you use position:absolute, then
// top and left are relative to the document or to the nearest containing
// positioned element. This means, for example, that an absolutely
// positioned element inside a relatively positioned element is positioned
// relative to the container element, not relative to the overall document.
// It is sometimes very useful to create a relatively positioned container
// with top and left set to 0 (so the container is laid out normally) in
//order to establish a new coordinate system origin for the absolutely
// positioned elements it contains. We might refer to this new coordinate
// system as “container coordinates” to distinguish it from document
// coordinates and viewport coordinates.

//MY SUMMARY NORMAL POSITIONINS IS TO VIEWPORT,RELATIVE TO WHRER IT WOULD BE , ABASOLUTE IS TO WHERE IT IS ENCLOSED OR NEXT TO

//Block elements, such as images, paragraphs, and <div> elements are
// always rectangular when laid out by the browser. Inline elements, such
// as <span>, <code>, and <b> elements, however, may span multiple
// lines and may therefore consist of multiple rectangles.


//SCROLLING 

//window based scroll
//scrollTo() method is very fundamental for what shows up when one scrolls 
// The scrollTo() method of the Window object takes the x and y
// coordinates of a point (in document coordinates) and sets these as the
// scrollbar offsets. That is, it scrolls the window so that the specified
// point is in the upper-left corner of the viewport. If you specify a point
// that is too close to the bottom or too close to the right edge of the
// document, the browser will move it as close as possible to the upper
//left corner but won’t be able to get it all the way there. The following
// code scrolls the browser so that the bottom-most page of the document
// is visible:

    //Get the heights of the document and viewport 
    let documentHeight = document.documentElement.offsetHeight;
    let viewportHeight = window.innerHeight;

    //And  scroll so that the last "page " shhows in the  viewport 
    window.scrollTo(0,documentHeight - viewportHeight)


//scrollBy
//The scrollBy() method of the Window is similar to
// scrollTo(), but its arguments are relative and are added to the
// current scroll position:
// Scroll 50 pixels down every 500 ms. Note there is no way to turn this off!
setInterval (() => {scrollBy (0,50)}, 500);


//PASSING SMOOTH TO SCROLL TO AND SCROLL BY 
// If you want to scroll smoothly with scrollTo() or scrollBy(),
// pass a single object argument instead of two numbers, like this:

window.scrollTo({
    left: 0,
    top: documentHeight - viewportHeight,
    behavior : "smooth"
})



//HTML ELEMENT BASED SCROLLONTG

//scrollIntoView()  a waonderful method based on showing a desired HTML element on the 
//the viewport amd it is used most times 
//brings element near top by default,but if false is the only argument 
//it (element) will be placed near the bottom 
// behavior : "smooth" can also be passed to scrollIntoView()


//HORIZONTAL SCROLLING AND OTHER PROPERTIES 
// You can also pass an object to scrollIntoView(), setting the
// behavior:"smooth" property for smooth scrolling. You can set
// the block property to specify where the element should be positioned
// vertically and the inline property to specify how it should be
// positioned horizontally if horizontal scrolling is needed. Legal values
// for both of these properties are start, end, nearest, and center



//SCROLLS COMPLETE
// 15.5.5 Viewport Size, Content Size, and Scroll
// Position
// As we’ve discussed, browser windows and other HTML elements can
// display scrolling content. When this is the case, we sometimes need to
// know the size of the viewport, the size of the content, and the scroll
// offsets of the content within the viewport. This section covers these
// details.

//For browser windows, the viewport size is given by the
// window.innerWidth and window.innerHeight properties.
// (Web pages optimized for mobile devices often use a <meta
// name="viewport"> tag in their <head> to set the desired
// viewport width for the page.) The total size of the document is the
// same as the size of the <html> element,
// document.documentElement. You can call
// getBoundingClientRect() on
// document.documentElement to get the width and height of the
// document, or you can use the offsetWidth and offsetHeight
// properties of document.documentElement. The scroll offsets of
// the document within its viewport are available as window.scrollX
// and window.scrollY. These are read-only properties, so you can’t
// set them to scroll the document: use window.scrollTo() instead.
// Things are a little more complicated for elements. Every Element
// object defines the following three groups of properties:

//offsetWidth     
//offsetHeight    
//offsetLeft      
//offsetTop       
//offsetParent

//clientWidth      
//clientHeight     
//clientLeft  

//scrollWidth
//scrollHeight
//scrollLeft
//clientTop        
//scrollTop

// The offsetWidth and offsetHeight properties of an element
// return its on-screen size in CSS pixels. The returned sizes include the
// element border and padding but not margins. The offsetLeft and
// offsetTop properties return the x and y coordinates of the element.
// For many elements, these values are document coordinates. But for
// descendants of positioned elements and for some other elements, such
//as table cells, these properties return coordinates that are relative to an
// ancestor element rather than the document itself. The
// offsetParent property specifies which element the properties are
// relative to. These offset properties are all read-only.

// clientWidth and clientHeight are like offsetWidth and
// offsetHeight except that they do not include the border size—only
// the content area and its padding. The clientLeft and clientTop
// properties are not very useful: they return the horizontal and vertical
// distance between the outside of an element’s padding and the outside
// of its border. Usually, these values are just the width of the left and top
// borders. These client properties are all read-only. For inline elements
// like <i>, <code>, and <span>, they all return 0.


// scrollWidth and scrollHeight return the size of an element’s
// content area plus its padding plus any overflowing content. When the
// content fits within the content area without overflow, these properties
// are the same as clientWidth and clientHeight. But when there
// is overflow, they include the overflowing content and return values
// larger than clientWidth and clientHeight. scrollLeft and
// scrollTop give the scroll offset of the element content within the
// element’s viewport. Unlike all the other properties described here,
// scrollLeft and scrollTop are writable properties, and you can
// set them to scroll the content within an element. (In most browsers,
// Element objects also have scrollTo() and scrollBy() methods
// like the Window object does, but these are not yet universally
// supported.
