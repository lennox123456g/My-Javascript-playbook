//CSS styles that are commonly scripted from JavaScript:
/// Setting the display style to “none” hides an element. You
/// can later show the element by setting display to some other
/// value.
// You can dynamically position elements by setting the
// position style to “absolute,” “relative,” or “fixed” and then
// setting the top and left styles to the desired coordinates.
// This is important when using JavaScript to display dynamic
// content like modal dialogues and tooltips.
// You can shift, scale, and rotate elements with the
/// transform style.
// You can animate changes to other CSS styles with the
/// transition style. These animations are handled
// automatically by the web browser and do not require
// JavaScript, but you can use JavaScript to initiate the
// animations.


// 15.4.1 CSS Classes
// The simplest way to use JavaScript to affect the styling of document
// content is to add and remove CSS class names from the class
// attribute of HTML tags. This is easy to do with the classList
// property of Element objects, as explained in 
//“The class attribute”.

//Suppose, for example, that your document’s stylesheet includes a
// definition for a “hidden” class:
 .hidden {
 display:none;
 }
//With this style defined, you can hide (and then show) an element with
// code like this:
 // Assume that this "tooltip" element has class="hidden" in the HTML file.
 // We can make it visible like this:
 document.querySelector("#tooltip").classList.remove("hidden");
 // And we can hide it again like this:
 document.querySelector("#tooltip").classList.add("hidden");


 //i will script the document ,but not the classes



//  15.3.6 Example: Generating a Table of Contents
// Example 15-1 shows how to dynamically create a table of contents for
// a document. It demonstrates many of the document scripting
// techniques described in the previous sections. The example is well
// commented, and you should have no trouble following the code.
// Example 15-1. Generating a table of contents with the DOM API
 /**
 * TOC.js: create a table of contents for a document.
 *
 * This script runs when the DOMContentLoaded event is fired 
and
 * automatically generates a table of contents for the 
document.
 * It does not define any global symbols so it should not 
conflict
 * with other scripts.
 *
 * When this script runs, it first looks for a document element 
with
 * an id of "TOC". If there is no such element it creates one 
at the
 * start of the document. Next, the function finds all <h2> 
through
 * <h6> tags, treats them as section titles, and creates a 
table of
 * contents within the TOC element. The function adds section 
numbers
 * to each section heading and wraps the headings in named 
anchors so
 * that the TOC can link to them. The generated anchors have 
names
 * that begin with "TOC", so you should avoid this prefix in 
your own
 * HTML.
 *
 * The entries in the generated TOC can be styled with CSS. All
 * entries have a class "TOCEntry". Entries also have a class 
that
 * corresponds to the level of the section heading. <h1> tags 
generate
 * entries of class "TOCLevel1", <h2> tags generate entries of 
class
 * "TOCLevel2", and so on. Section numbers inserted into 
headings have
 * class "TOCSectNum".
 *
 * You might use this script with a stylesheet like this:
 *
 *   #TOC { border: solid black 1px; margin: 10px; padding: 
10px; }
 *   .TOCEntry { margin: 5px 0px; }
 *   .TOCEntry a { text-decoration: none; }
 *   .TOCLevel1 { font-size: 16pt; font-weight: bold; }
 *   .TOCLevel2 { font-size: 14pt; margin-left: .25in; }
 *   .TOCLevel3 { font-size: 12pt; margin-left: .5in; }
 *   .TOCSectNum:after { content: ": "; }
 *
 * To hide the section numbers, use this:
 *
 *   .TOCSectNum { display: none }
 **/
 document.addEventListener("DOMContentLoaded", () => {
    // Find the TOC container element.
    // If there isn't one, create one at the start of the document.
    let toc = document.querySelector("#TOC");
    if (!toc) {
        toc = document.createElement("div");
        toc.id = "TOC";
        document.body.prepend(toc);
    }
    // Find all section heading elements. We're assuming here that the
    // document title uses <h1> and that sections within the document are
    // marked with <h2> through <h6>.
    let headings = document.querySelectorAll("h2,h3,h4,h5,h6");
    // Initialize an array that keeps track of section numbers.
    let sectionNumbers = [0,0,0,0,0];
    // Now loop through the section header elements we found.
    for(let heading of headings) {
        // Skip the heading if it is inside the TOC container.
        if (heading.parentNode === toc) {
            continue;
        }
        // Figure out what level heading it is.
        // Subtract 1 because <h2> is a level-1 heading.
        let level = parseInt(heading.tagName.charAt(1)) - 1;
        // Increment the section number for this heading level
        // and reset all lower heading level numbers to zero.
        sectionNumbers[level-1]++;
        for(let i = level; i < sectionNumbers.length; i++) {
            sectionNumbers[i] = 0;
        }
        // Now combine section numbers for all heading levels
        // to produce a section number like 2.3.1.
        let sectionNumber = sectionNumbers.slice(0, level).join(".");
        // Add the section number to the section header title.
        // We place the number in a <span> to make it styleable.
        let span = document.createElement("span");
        span.className = "TOCSectNum";
        span.textContent = sectionNumber;
        heading.prepend(span);
        // Wrap the heading in a named anchor so we can link to it.
        let anchor = document.createElement("a");
        let fragmentName = `TOC${sectionNumber}`;
        anchor.name = fragmentName;
        heading.before(anchor);    // Insert anchor before heading
        anchor.append(heading);    // and move heading inside anchor
        // Now create a link to this section.
        let link = document.createElement("a");
        link.href = `#${fragmentName}`;     // Link destination
        // Copy the heading text into the link. This is a safe use of
        // innerHTML because we are not inserting any untrusted strings.
        link.innerHTML = heading.innerHTML;
        // Place the link in a div that is styleable based on the level.
        let entry = document.createElement("div");
        entry.classList.add("TOCEntry", `TOCLevel${level}`);
        entry.append(link);
        // And add the div to the TOC container.
        toc.append(entry);
    }
});



 //ANIMATIONS 
 ///15.4.5 CSS Animations and Events
// Suppose you have the following two CSS classes defined in a
 stylesheet:
 .transparent { opacity: 0; }
 .fadeable { transition: opacity .5s ease-in }
 
// If you apply the first style to an element, it will be fully transparent and
//therefore invisible. But if you apply the second style that tells the
// browser that when the opacity of the element changes, that change
// should be animated over a period of 0.5 seconds, “ease-in” specifies
// that the opacity change animation should start off slow and then
// accelerate.

// Now suppose that your HTML document contains an element with the
// “fadeable” class:
 <div id="subscribe" class="fadeable notification">...</div>
// In JavaScript, you can add the “transparent” class:
 document.querySelector("#subscribe").classList.add("transpare nt");

// This element is configured to animate opacity changes. Adding the
// “transparent” class changes the opacity and triggers an animate: the
// browser “fades out” the element so that it becomes fully transparent
// over the period of half a second.
// This works in reverse as well: if you remove the “transparent” class of
// a “fadeable” element, that is also an opacity change, and the element
// fades back in and becomes visible again.
// JavaScript does not have to do any work to make these animations
// happen: they are a pure CSS effect. But JavaScript can be used to
// trigger them.
 
// JavaScript can also be used to monitor the progress of a CSS transition
// because the web browser fires events at the start and end of a
//transition. The “transitionrun” event is dispatched when the transition
// is first triggered. This may happen before any visual changes begin,
// when the transition-delay style has been specified. Once the
// visual changes begin a “transitionstart” event is dispatched, and when
// the animation is complete, a “transitionend” event is dispatched. The
// target of all these events is the element being animated, of course. The
// event object passed to handlers for these events is a TransitionEvent
// object. It has a propertyName property that specifies the CSS
// property being animated and an elapsedTime property that for
// “transitionend” events specifies how many seconds have passed since
// the “transitionstart” event.
// In addition to transitions, CSS also supports a more complex form of
// animation known simply as “CSS Animations.” These use CSS
// properties such as animation-name and animation-duration
// and a special @keyframes rule to define animation details. Details of
// how CSS animations work are beyond the scope of this book, but once
// again, if you define all of the animation properties on a CSS class, then
// you can use JavaScript to trigger the animation simply by adding the
// class to the element that is to be animated.
// And like CSS transitions, CSS animations also trigger events that your
// JavaScript code can listen form. “animationstart” is dispatched when
// the animation starts, and “animationend” is dispatched when it is
// complete. If the animation repeats more than once, then an
// “animationiteration” event is dispatched after each repetition except the
// last. The event target is the animated element, and the event object
// passed to handler functions is an AnimationEvent object. These events
//include an animationName property that specifies the
// animation-name property that defines the animation and an
// elapsedTime property that specifies how many seconds have passed
// since the animation started.


//ALL ANIMATIONS ARE IN CSS ,tehreis no shortcut,one out to learn them 
//the best thing one can do is to cript them 
//to  script for change in position,etc 