//when a function is defined in  an object ,that function is called  called a methiod 
//BEFORE ES6 
let square = {
    area: function () { return 
        this.side * this.side;
    },//THIS IS A METHOD 
    side: 10
};

square.area()  //=>100



//IN ES6 ,the colon and the function keyword can be removed 
let squares ={
    area() {return this.side * this.side;},///area is a method 
    side:10

};
squares.area()  //=>100