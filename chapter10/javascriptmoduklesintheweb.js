//How modules work in webbrowsers 
//one may  ot need bundling tools in development 
//because all browsers nowdays have tried to optimise their RS6 module implementation a and provide native support for javascript modules 



///THE REASON WE USE SCRIPT TO LOD JAVASCRIPT IN THE BROWSER 
//Module code and non module code is executed differently in the browser 
//so we have to let the browser know that we are using a module  using the 
//<script type="module"> tag in html

//<script type="module"> tag marks the start of a modular program 
//and none of the  odules it imports is supposed to be in the script tag 



//10.3.7 import.meta.url
// There is one final feature of the ES6 module system to discuss. Within
// an ES6 module (but not within a regular <script> or a Node module
//loaded with require()), the special syntax import.meta refers to
// an object that contains metadata about the currently executing module.
// The url property of this object is the URL from which the module
// was loaded. (In Node, this will be a file:// URL.)
// The primary use case of import.meta.url is to be able to refer to
// images, data files, or other resources that are stored in the same
// directory as (or relative to) the module. The URL() constructor makes
// it easy to resolve a relative URL against an absolute URL like
// import.meta.url. Suppose, for example, that you have written a
// mo//dule that includes strings that need to be localized and that the
// localization files are stored in an l10n/ directory, which is in the
// same directory as the module itself. Your module could load its strings

// using a URL created with a function, like this:
 function localStringsURL(locale) {
 return new URL(`l10n/${locale}.json`, import.meta.url);
 }

 //import() needs to be learnt about more 