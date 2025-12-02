//we use the new keyword and the function called the constructor ins invoked to initialise properties of the object
new Object()
new Point(2,3)


//if no arguments are passed, the brackets can be eliminated 
new Object
new Date

//Object creation expressions


//the operator is either a logical operator or a bitwise operator(mostly single incase where we have them doubling for anotehr use )
//operantors
//+  //Convert to number
//~   Invert bits
// !  Invert boolean value
//delete   remove a property
//typeof   Determine type of operand
//void      Return undefined value
// *, /, %   Multiply, divide, remainder
//** exponentiate
//|   compute bitwise OR and other bitwise operands a re single symbols
// ||  OR
//??   Choose 1st defined operand
// ?: Choose 2nd or 3rd operand

//ternary  operator
// ?: combines three expressions into one

//operators that exect boolean values can work with operand type


//assignment operators are used for opernds of type lval
//l. lvalue is a historical term that means “an expression that can legally appear on the
// left side of an assignment expression.”

//these include variables, properties of objects and elements of arrays are lvalues


// When new operators are added to JavaScript, they do not always fit
// naturally into this precedence scheme. The ?? operator (
// shown in the table as lower-precedence than || and &&, but, in fact, its
// precedence relative to those operators is not defined, and ES2020
// requires you to explicitly use parentheses if you mix ?? with either ||
//or &&. Similarly, the new ** exponentiation operator does not have a
// well-defined precedence relative to the unary negation operator, and
// you must use parentheses when combining negation with
// exponentiation


//Operator associativity means calculations diresctio
//some start from left to right otehrs from right to left

 w = x - y - z;
// is the same as:
 w = ((x - y) - z)
//even addition from R-L



//On the other hand, the following expressions:  Right to left
 y = a ** b ** c;
 x = ~-y;
 w = x = y = z;
 q = a?b:c?d:e?f:g;
// are equivalent to:
 y = (a ** (b ** c));
 x = ~(-y);
w = (x = (y = z));
q = a?b:(c?d:(e?f:g));

Math.pow() //used to do what

//SOME RULES
//**  does and this is the new way
//all numbers in js are floating points so all division returns floating point
//division by 0 is negative infinity and 0/0 is NaN
// -5 % 2 gives -1 modulo returns the remainder with the sign of the first operand
//THE + OPERATOR gives priority to strings A number added to a string is converted to a string 