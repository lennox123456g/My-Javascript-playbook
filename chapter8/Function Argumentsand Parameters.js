//number of arguments being less or more than the parameters 
//the extra values are set to undefined 

//Append the names of of the enumerable properties of object O to the
//Array a , and return a .if a is ommitted ,create and return a new array 

function getPropertyNames(o,a){//o and  a are parameteres 
    if (a === undefined ) a = [];//if undefined use a new array 
    for (let property in o) a.push(property);
    return a;
}

//getPropertyNames() can be invoked with one or two arguments 
let o ={x:1}, p = {y:2, z:3};
let a = getPropertyNames(o); // a == ["x"]; get  o's properties in the new array 
getPropertyNames(p,a); //a ==["x", "y","z"]; add p's properties to  it 


///we can use the  || operator insteand of is 
//like the if in the function woud be 
a = a || [];  //the || returns its first argument if that argument is truthy , otherwise it returns the second argument 
//in writiing optionak arguments ,they should always come second not first ,,like here the creating the enw array is optional 
//so that when the frist passes ,they bcan be thrown u8nder the bucket 


//Defining the default value of a a parameter  
//when no argument is propvided, follow the paameter name with equal signs 

//Append the names of teh enumerable properties  of object o to the 
//array a and return a. if a is ommited ,craete and return a new array 

function getPropertyNames(o, a =[]){
    for (let property in o) a .push(property);
    return a;
}

//one parameter can also be used to set default values for another parameter 
 // If only width is supplied, make it twice as high as it is wide.
 const rectangle = (width, height=width*2) => ({width, 
height});
 rectangle(1)  // => { width: 1, height: 2 }

 ///so this shows that parameter defaukts also wor for arrow function

 //REST ARAEMETERS..NEED TO BE TESEARCHED MORE ABOUT
//  Parameter defaults enable us to write functions that can be invoked
// with fewer arguments than parameters. Rest parameters enable the
// opposite case: they allow us to write functions that can be invoked with
// arbitrarily more arguments than parameters. Here is an example
// function that expects one or more numeric arguments and returns thelargest one:
function max(first=-Infinity, ...rest) {
    let maxValue = first; // Start by assuming the first arg is biggest
    // Then loop through the rest of the arguments, looking for bigger
    for(let n of rest) {
    if (n > maxValue) {
        maxValue = n;
    }
}
 // Return the biggest
 return maxValue;
 }
 max(1, 10, 100, 2, 3, 1000, 4, 5, 6)  // => 1000

// A rest parameter is preceded by three periods, and it must be the last
// parameter in a function declaration. When you invoke a function with a
// rest parameter, the arguments you pass are first assigned to the non-rest
// parameters, and then any remaining arguments (i.e., the “rest” of the
// arguments) are stored in an array that becomes the value of the rest
// parameter. This last point is important: within the body of a function,
// the value of a rest parameter will always be an array. The array may be
// empty, but a rest parameter will never be undefined. (It follows
// from this that it is never useful—and not legal—to define a parameter
// default for a rest parameter.)

//WHERE YOU FIND  CODE WRITEN WITH THE ARGUMENTS OBJECT ,REPLACE IT WITH THE REST CODE

// The spread operator ... is used to unpack, or “spread out,” the
// elements of an array (or any other iterable object, such as strings) in a
// context where individual values are expected. We’ve seen the spread
// operator used with array literals in 
//§7.1.2. The operator can be used, in
// the same way, in function invocations:
let numbers = [5, 2, 10, -1, 9, 100, 1];
 Math.min(...numbers)  // => -1
// Note that ... is not a true operator in the sense that it cannot be
// evaluated to produce a value. Instead, it is a special JavaScript syntax
// that can be used in array literals and function invocations.
// When we use the same ... syntax in a function definition rather than
// a function invocation, it has the opposite effect to the spread operator.
// As we saw in §8.3.2, using ... in a function definition gathers
// multiple function arguments into an array. Rest parameters and the
// spread operator are often useful together, as in the following function,
// which takes a function argument and returns an instrumented version
// of the function for testing:


 // This function takes a function and returns a wrapped version
 function timed(f) {
    return function(...args) {  // Collect args into a rest parameter array
        console.log(`Entering function ${f.name}`);
        let startTime = Date.now();
        try {
            // Pass all of our arguments to the wrapped function
            return f(...args);  // Spread the args back out 
again
        }
        finally {
            // Before we return the wrapped return value, print elapsed time.
            console.log(`Exiting ${f.name} after 
${Date.now()-startTime}ms`);
        }
    };
 }



// Compute the sum of the numbers between 1 and n by brute force
 function benchmark(n) {
    let sum = 0;
    for(let i = 1; i <= n; i++) sum += i;
    return sum;
 }
 // Now invoke the timed version of that test function
 timed(benchmark)(1000000) // => 500000500000; this is the sum of the numbers


 //DESTRUCTURING ARGMETS  WILL BE DONE LATER