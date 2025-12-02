//example is analogclock.html
// You’ll notice that the descendants of the <svg> tag are not normal
// HTML tags. <circle>, <line>, and <text> tags have obvious
// purposes, though, and it should be clear how this SVG graphic works.
// There are many other SVG tags, however, and you’ll need to consult
// an SVG reference to learn more. You may also notice that the
// stylesheet is odd. Styles like fill, stroke-width, and text
//anchor are not normal CSS style properties. In this case, CSS is
//essentially being used to set attributes of SVG tags that appear in the
// document. Note also that the CSS font shorthand property does not
// work for SVG tags, and you must explicitly set font-family,
// font-size, and font-weight as separate style properties.


 (function updateClock() { // Update the SVG clock graphic to show current time
    let now = new Date();                       // Current time
    let sec = now.getSeconds();                 // Seconds
    let min = now.getMinutes() + sec/60;        // Fractional minutes
    let hour = (now.getHours() % 12) + min/60;  // Fractional hours
    let minangle = min * 6;                     // 6 degrees per minute
    let hourangle = hour * 30;                  // 30 degrees per hour
    // Get SVG elements for the hands of the clock
    let minhand = document.querySelector("#clock .minutehand");
    let hourhand = document.querySelector("#clock .hourhand");
    // Set an SVG attribute on them to move them around the clock face
    minhand.setAttribute("transform", 
`rotate(${minangle},50,50)`);
    hourhand.setAttribute("transform", 
`rotate(${hourangle},50,50)`);
    // Run this function again in 10 seconds
    setTimeout(updateClock, 10000);
 }()); // Note immediate invocation of the function here.