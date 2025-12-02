//It takes no arguments 
//used to convert objects to strings 

let s = {x:1 , y:1 }.toString(); //s =="object Object"  has been changes to strings here 

//But this  doesnot make much more sense so most so classes define their own versions of the toString() method 

let point  = { x:1 , y:1, toString:function()
    {
        return  `(${this.x}, ${this.y})`
    }
}

String(point)  //=> "(1,2)":to string() is used for string conversions 
