//formats numbers ,dats  and times according to local conventions

//here this class defined its own tostring and toLocalString(methods )
let point = {
    x: 1000, 
    y : 2000,

    tostring:function(){
        return  `(${this.x}, ${this.y})`;
    },
    toLocaleString:function(){
        return  `(${this.x.toLocaleString()}, ${this.y.toLocaleString()})`
    }
}


point.toString()        // => "(1000, 2000)"
point.t


///Value of() to change objects to numbers and otehr primitive types 
 let points = {
        x: 3,
        y: 4,
    valueOf: function() { 
    return Math.hypot(this.x, this.y); 
}
 };
 Number(points)  // => 5: valueOf() is used for conversions to 
numbers
point > 4      // => true
point > 5       // => false
point < 6      // => true


//there is also to json()