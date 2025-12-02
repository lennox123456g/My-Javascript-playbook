//Creating svgs from acratch 
//we se the CreateELemntNS function 
//becuse these RE XML tags and not htmll tags 


// Even though SVG tags can be included within HTML documents, they
// are technically XML tags, not HTML tags, and if you want to create
// SVG elements with the JavaScript DOM API, you can’t use the normal
// createElement() function that was introduced in §15.3.5. Instead
// you must use createElementNS(), which takes an XML
// namespace string as its first argument. For SVG, that namespace is the
// literal string “http://www.w3.org/2000/svg.”


//path elements show the slices of the piechart
//it uses andgles , coordinates ,etc 
//M means move to , L means line to 

/**
 * Create an <svg> element and draw a pie chart into it.
 *
 * This function expects an object argument with the following 
properties:
 *
 *   width, height: the size of the SVG graphic, in pixels
 *   cx, cy, r: the center and radius of the pie
 *   lx, ly: the upper-left corner of the chart legend
 *   data: an object whose property names are data labels and 
whose
 *         
property values are the values associated with each 
label
 *
 * The function returns an <svg> element. The caller must 
insert it into
 * the document in order to make it visible.
 */

function pieChart(options){
    let { width, height, cx,  cy, r, lx, ly} = options;

    //This is the xml namespace for svg elements 
    let svg =  "http://www.w3.org/2000/svg";

    //create <svg> element and specify pixels size and user coordinates 
    let chart = document.createElementNS(svg, "svg");
    chart .setAttribute("width", width);
    chart.setAttribute("height", height);
    chart.setAttribute("viewBox", `0 0 ${width} ${height}`);

    //Dfeine the text styles we'll use for the chart.If we leave these
    //values unsethere ,they can be set with CSS Instead 
    chart.setAttribute("font-family", "sans-serif");
    chart.setAttribute("font-size", "18");

    //Get labels and values as arrays and add up 
    // the vauses soto know how bog the pie is 
    let labels = Object.keys(data);
    let values =  Object.values(data);
    let total = values.reduce(() => x + y);

    //figure out alll the nagles of all the slices .slice [i]
    //starts at angle [i]
     let angles = [0];
     values.forEach((x,i) => angles.push(angles[i] + x/total * 2 * Math.PI));

     //nOW LOOP OVER THROUGHT THE SLICES of the pie 
     values.forEach(() => {
        //com[utes two points were our slice intersects the circle
        //ese formulas are chosen so thatan angle of 0 is at 12 O'clock
        //and positive angles increase clockwise 
        let x1 = cx + r * Math.sin(angles[i]);
        let y1 = cy - r * Math.cos(angles[i]);
        let x2 = cx + r * Math.sin(angles[i+1]);
        let y2 = cy - r * Math.cos(angles[i+1]);


        //THis is a flag for angles larger than half circle 
        //It is requiered by the svg arc drawing componnet 
        let big = (angles[ i + 1] - angles[i] > Math.PI) ? 1:0;
        //This string describes how to draw a slice of the piehchart
        let path = `M${cx},${cy}` +     // Move to circle center.
        `L${x1},${y1}` +            // Draw line to (x1,y1).
        `A${r},${r} 0 ${big} 1` +   // Draw an arc of radius r...
        `${x2},${y2}` +             // ...ending at to (x2,y2).
        "Z";                        // Close path back to (cx,cy).


        //compute teh CSS colour of the slice .This formula works for only 
        //abput 15 colors, so dont include more than 15 slices in the chart
            let color = `hsl(${(i*40)%360},${90-3*i}%,${50+2*i}%)`; 
        // We describe a slice with a <path> element. Note 
        //createElementNS().
        let slice = document.createElementNS(svg, "path");
        //Now se ttribites on the pathe element
        slice.setAttribute("d", path);   //set teh path for this slice
        slice.setAttribute("fill", color);       // Set slice color
        slice.setAttribute("stroke", "black");   // Outline slice in black
        slice.setAttribute("stroke-width", "1"); // 1 CSS pixel thick
        chart.append(slice);       // Add slice to chart

        //Now add a lttle matching square for the key 
        let icon = document.createElementNS(svg, "rect");
        icon.setAttribute("x", lx);   // Position the square
        icon.setAttribute("y", ly + 30*i);
        icon.setAttribute("width", 20);          // Size the square
        icon.setAttribute("height", 20);
        icon.setAttribute("fill", color);        // Same fill color as slice
        icon.setAttribute("stroke", "black");    // Same outline, too.
        icon.setAttribute("stroke-width", "1");
        chart.append(icon);       // Add to the chart
        // And add a label to the right of the rectangle
        let label = document.createElementNS(svg, "text");
        label.setAttribute("x", lx + 30);        // Position the text
        label.setAttribute("y", ly + 30*i + 16);
        label.append(`${labels[i]} ${value}`);   // Add text to label
        chart.append(label);                     // Add label to the chart
    });
    return chart;
}

//function for drawing the piechart
 document.querySelector("#chart").append(pieChart({
    width: 640, height:400,    // Total size of the chart
    cx: 200, cy: 200, r: 180,  // Center and radius of the 
pie
    lx: 400, ly: 10,           // Position of the legend
    data: {                    // The data to chart
        "JavaScript": 71.5,
        "Java": 45.4,
        "Bash/Shell": 40.4,
        "Python": 37.9,
        "C#": 35.3,
        "PHP": 31.4,
        "C++": 24.6,
        "C": 22.1,
        "TypeScript": 18.3,
        "Ruby": 10.3,
        "Swift": 8.3,
        "Objective-C": 7.3,
        "Go": 7.2,
    }
 }));
