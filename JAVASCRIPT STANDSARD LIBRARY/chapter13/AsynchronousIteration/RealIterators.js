//An iterable object is one that can be used with  for/of loop
//It defines a method with the symbolic name Symbol.iterator
//This method returns an iterator
// object. The iterator object has a next() method, which can be called
// repeatedly to obtain the values of the iterable object. The next()
// method of the iterator object returns iteration result objects. The
// iteration result object has a value property and/or a done property.


// First, an asynchronously iterable object
//  implements a method with the symbolic name
// Symbol.asyncIterator instead of Symbol.iterator. (As
// we saw earlier, for/await is compatible with regular iterable
// objects but it prefers asynchronously iterable objects, and tries the
// Symbol.asyncIterator method before it tries the
// Symbol.iterator method.) Second, the next() method of an
// asynchronous iterator returns a Promise that resolves to an iterator
// result object instead of returning an iterator result object directly