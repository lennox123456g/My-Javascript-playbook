//suppose you writev
async function f(x) { /* body */ }

// You can think about this as a Promise-returning function wrapped
//  around the body of your original function:

function f(x){
    return new Promise(function(resolve,reject){
        try{
            resolve((function(x){/*body*/}))n
        }
        catch(e){
            reject(e);
        }
    });
}


//It is harder to express the await keyword in terms of a syntax
// transformation like this one. But think of the await keyword as a
// marker that breaks a function body up into separate, synchronous
// chunks. An ES2017 interpreter can break the function body up into a
// sequence of separate subfunctions, each of which gets passed to the
// then() method of the await-marked Promise that precedes it.