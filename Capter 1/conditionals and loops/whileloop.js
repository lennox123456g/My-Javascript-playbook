function factorial(n){//a function to compute factorials
    let product =1; //starting with a product of 1
    while(n>1){ //creating a while loop
        product *= n; //Shortcut for product = product
        n--; // Shortcut for n = n - 1
    }
    return product; //return the product
}
factorial(4)