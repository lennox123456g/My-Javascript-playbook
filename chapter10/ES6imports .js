//You import values that have been exported by other  modules 
//the simples form of import is used for modules that define a default export 

import BitSet from './bitset.js';
// This is the import keyword, followed by an identifier, followed by
// the from keyword, followed by a string literal that names the module
// whose default export we are importing. The default export value of the
// specified module becomes the value of the specified identifier in the
// current module.

//modeles with default values
import BitSet from './bitset.js';
//modeleu with  on default vavalues exported 
 import { mean, stddev } from "./stats.js";
//importing the default value togther with non default values 
import Histogram, { mean, stddev } from "./histogram-stats.js"
//importing everything from the module 
import * as stats from "./stats.js";

//no export modeules 
 import "./analytics.js";

 // If two modules export two different values using the same name and
// you want to import both of those values, you will have to rename one
// or both of the values when you import it. Similarly, if you want to
// import a value whose name is already in use in your module, you will
// need to rename the imported value. You can use the as keyword with
// named imports to rename them as you import them:
 import { render as renderImage } from "./imageutils.js";
 import { render as renderUI } from "./ui.js";
// These lines import two functions into the current module. The
// functions are both named render() in the modules that define them
// but are imported with the more descriptive and disambiguating names
// renderImage() and renderUI().
// Recall that default exports do not have a name. The importing module
// always chooses the name when importing a default export. So there is
// no need for a special syntax for renaming in that case.

//for a module that exports the default value and na,ed values we ciould aslo import like thuis while renamimg
 import { default as Histogram, mean, stddev } from 
"./histogram-stats.js";

//In this case, the JavaScript keyword default serves as a placeholder
// and allows us to indicate that we want to import and provide a name
// for the default export of the module.
// It is also possible to rename values as you export them, but only when
// using the curly brace variant of the export statement. It is not
// common to need to do this, but if you chose short, succinct names for
// use inside your module, you might prefer to export your values with
// more descriptive names that are less likely to conflict with other
// modules. As with imports, you use the as keyword to do this:
export {
 layout as calculateLayout,
 render as renderLayout
 };

//  Keep in mind that, although the curly braces look something like object
// literals, they are not, and the export keyword expects a single
// identifier before the as, not an expression.

//the re-export is not enticing //butit also use the export keyword 
//will see what the future brings 