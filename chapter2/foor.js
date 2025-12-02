let primes = [2,3,5,7]; // Fixed: removed 4 (not prime) and added proper primes

function sum(array) { // compute the sum of the elements of an array
    let sum = 0; // starting with an initial sum of 0
    for (let x of array) { // loop over array assigning each element to x
        sum += x;
    }
    return sum; // return the sum
} // Fixed: removed semicolon here

console.log(sum(primes)); // ✅ now prints 17