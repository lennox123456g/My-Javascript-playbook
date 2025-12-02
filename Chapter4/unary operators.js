//these opoerators modify the value of a single operand  to produce a new value
// ++, --,+ and -
//+  unary plus
//- unary minus 

// ++ increment operator

// When used before the operand, where it is known as
// the pre-increment operator, it increments the operand and evaluates
// to the incremented value of that operand. When used after the
// operand, where it is known as the post-increment operator, it
// increments its operand but evaluates to the unincremented value of
// that operand. Consider the difference between these two lines of
let i = 1, j = ++i;    // i and j are both 2  when used beore the operand cllaed a preincrement operator
let n = 1, m = n++;    // n is 2, m is 1

//-- acts the same way


//The != and !== operators test for the exact opposite of the == and
// === operators. 

//The != inequality operator returns false if two
// values are equal to each other according to == and returns true
// otherwise. The !== operator returns false if two values are strictly
// equal to each other and returns true otherwise. A

//arryas nas object are never equal whatever the case even when they have the same values  and names

//using ===
// If both values refer to the same object, array, or function, they
// are equal. If they refer to different objects, they are not equal,
// even if both objects have identical properties.