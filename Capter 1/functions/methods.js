//when we use functions assigne to properties of an object even on arrays we call them methods 
let a = [];
a.push(1,2,3); //push method adding elements to an array
a.reverse(); //reverses order of elemsnts in ana array

let points = [
    {x : 0, y:0},
    {x : 0, y:0}
];


//DEFINING OUR OWN METHODS 
//the "this keyword" refers to teh object on which the method is defined ,,here the object is the points array
points.dist = function(){//define a method to compute distance between points 
    let p1 = this[0];//first element of the array we are invoked on
    let p2 = this[1]; //second element of the "this" object
    let a = p2.x - p1.x;  // Difference in x coordinates
    let b = p2.y - p1.y;   // Difference in y coordinates
    return Math.sqrt(a * a + //the pythagoras theorem
        + b*b
    );//Math.sqrt computes the square root
}

points.dist()
