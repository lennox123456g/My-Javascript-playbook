//A generator is a kind of iterator defined with powerful new ES6
// syntax; it’s particularly useful when the values to be iterated are not the
// elements of a data structure, but the result of a computation.



// To create a generator, you must first define a generator function. A
// generator function is syntactically like a regular JavaScript function but
// is defined with the keyword function* rather than function.

//When you invoke a
// generator function, it does not actually execute the function body, but
// instead returns a generator object. 


// This generator object is an iterator.
// Calling its next() method causes the body of the generator function
// to run from the start (or whatever its current position is) until it reaches
// a yield statement. yield is new in ES6 and is something like a
// return statement. The value of the yield statement becomes the
// value returned by the next() call on the iterator. An example makes
// this clearer: 


//A genrator function that yields the set of One digit (base-10) primes 
fuction* oneDigitPrimes(){//invoking this function doesnt ru the code 
    yield 2; //but just returns a generator object .Calling 
    yield 3;  // the next() method of that generator runs
    yield 5;  // the code until a yield statement provides
    yield 7;  // the return value for the next() method.
 }
 
// When we invoke the generator function, we get a generator
let primes = oneDigitPrimes();

//A generator is an iterator objec6t that iterates the yielded values 
primes.next().value          // => 2
primes.next().value          // => 3
primes.next().value          // => 5
primes.next().value          // => 7
primes.next().done           // => true


//generators have the  Symbol.iterator method to make them iterable
 primes[Symbol.iterator]()    
// => primes
 // We can use generators like other iterable types
 [...oneDigitPrimes()]        // => [2,3,5,7]
 let sum = 0;
 for(let prime of oneDigitPrimes()) sum += prime;
 sum   //=>17