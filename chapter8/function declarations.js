//1. an identifier wich is the name of the function 
//this is taken as the name of the variable and the newly created function object is assigned to this variable 
//2. parmaeters in parenthesis  which behave like local variables within the body of the function
//3. A pair of curly braces which is the boy of the function with zero or more JS ststemnets which are executed whenevr the function is invoked 


//prnt    the name and value of each property of o 
function printprops(o){
    for(let p in o){
        console.log(`${p}: ${o[p]}\n`);
    }
}

//just like printprops 
//. The value of an invocation of the printprops() function is always
//  undefined. If a function does not contain a return statement, is
//  simply executes each statement in the function body until it reaches the
//  end, and returns the undefined value to the caller

//A recursive function(One tthat calls itself like that which computes factorials )
//recall that x! is the product of x and all positive integers less than it 
function factorial(x){//factorial the name and x is the local  variable 
    if (x <=1 ) return 1;
    return x * factorial(x-1);//here the name of the  function is a variable whose vakue is the function itself 

}


//computing distance between cartesian points 
// (x1,y1) and (x2,y2).

function distance(x1, y1,x2,y2){
    let dx = x2 - x1;
    let dy = y2 - y1;
    return Math.sqrt(dx*dx + dy*dy)
}

// The return statement causes the function to stop
// executing and to return the value of its expression (if any) to the caller