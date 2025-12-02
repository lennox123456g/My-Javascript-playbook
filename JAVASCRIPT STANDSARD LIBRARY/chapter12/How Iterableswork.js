//onw ought to know 
//1.Iterable objects te arrays,sets ,maps,etc which can be iterated
//2.The iterator object itself  which performs iteration
//3.iteration result object which holds the result of each step of iteration       


//1.The iterable objet has an iterator method that returns an iterator object
//2.the iterator object has a next() method the returns an iteration result object
//3.The iteration resukt object is an object with properties  named value and done 


//so to do theis ,we fisrst call the iterable method of the iterable object 
//then call next method() of the iterator  repeatedly until the  return value  has its done property set to true 

//the name of the iterable method of the iterable object is 
// Symbol.iterator 

//Example 
let iterable = [99]; //the arry is the iterable object here  and its assigned to variabkle iterator
let iterator = iterable[Symbol.iterator](); //the array is iterable method ids caled on it here and the result is assigned to iterator
for (let result = iterator.next(); !result.done; result = iterator.next()){//the result property is then called on the iterator 
    console.log(result.value) //result value = 99
}//this loop is to loop over the iterator object nntil the vulue is equal to don