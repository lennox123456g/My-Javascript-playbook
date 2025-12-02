//Equality and relational operators  check wether two values are equal
//then unequal,less than a, greater than ,etc evaluate whether a value is true or false 
let x = 2, y=3;
x === y //false  equality
x !== y //true inequality
x > y //false
x < y //true
x <= y //true
x >= y //false
"two" === "three" //false because "tw" is alphabetically grater than "th"
 false === (x > y) //true  coz false = false

//Logical operators  combine or invert boolean values
(x ===2) && ( y==3) //true both comparisons are true && is and
(x > 3) || (y < 3)  //false since neither comparison is true

//|| is OR

!(x === y)  //true: ! inverts a boolean value
//what was false becomes tru and vice versa 