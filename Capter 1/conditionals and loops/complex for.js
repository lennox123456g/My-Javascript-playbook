function factorise2(n){
    let i, product=1;
    for(i=2; i < n; i++) //automatically increment i from 2 upto n
    product *= i;  // Do this each time. {} not needed for 1-line loops
    return product; // Return the factorial
};
factorial2(5)              // => 120: 1*2*3*4*5