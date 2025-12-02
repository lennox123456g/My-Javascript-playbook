//stylesheets are asosiated with the style tag and the 
//link tag 
//Both of these are regular HTML tags, so
//you can give them both id attributes and then look them up with
// document.querySelector().

// The Element objects for both <style> and <link> tags have a
// disabled property that you can use to disable the entire stylesheet.
// You might use it with code like this:

function toggleTheme(){
    let lightTheme = document.querySelector("#light-theme");
    let darkTheme = document.querySelector("#darktheme");
    if(darkTheme.disabled){ //currently light ,switch to dark
        lightTheme.disabled= true;
        darkTheme.disabled = false;
    } else {  //currentl dark,switch to Light 
        lightTheme.disabled = false;
        darkTheme= true;
    }
}

// Another simple way to script stylesheets is to insert new ones into the
// document using DOM manipulation techniques we’ve already seen.
// For example:
 function setTheme(name) {
    // Create a new <link rel="stylesheet"> element to load the named stylesheet
    let link = document.createElement("link");
    link.id = "theme";
    link.rel = "stylesheet";
    link.href = `themes/${name}.css`;
    // Look for an existing link with id "theme"
    let currentTheme = document.querySelector("#theme");
    if (currentTheme) {
        // If there is an existing theme, replace it with the new one.
        currentTheme.replaceWith(link);
    } else {
        // Otherwise, just insert the link to the theme stylesheet.
        document.head.append(link);
    }
 }

  //Less subtly, you can also just insert a string of HTML containing a
// <style> tag into your document. This is a fun trick, for example:
 document.head.insertAdjacentHTML(
    "beforeend",
    "<style>body{transform:rotate(180deg)}</style>"
 );
// Browsers define an API that allows JavaScript to look inside
// stylesheets to query, modify, insert, and delete style rules in that
// stylesheet. This API is so specialized that it is not documented here.
// You can read about it on MDN by searching for “CSSStyleSheet” and
// “CSS Object Model.”