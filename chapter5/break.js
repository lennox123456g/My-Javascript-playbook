//it is used alone
//used to exit a loop or switch and it  ust appear nside them
//in loops it is used to exit prematurely ,exits one 
//the goal is met, if a certain value being looked for 
//in an array is found
for(let i =0; i < a.length; i++){
    if (a[i] === target) break;
}

// You need the labeled form of the break statement when you want to
// break out of a statement that is not the nearest enclosing loop or a
// switch. The following code demonstrates:
let matrix = getData();  // Get a 2D array of numbers from //somewhere
 // Now sum all the numbers in the matrix.
 let sum = 0, success = false;
 // Start with a labeled statement that we can break out of if errors occur
 computeSum: if (matrix) {
    for(let x = 0; x < matrix.length; x++) {
        let row = matrix[x];
        if (!row) break computeSum;
        for(let y = 0; y < row.length; y++) {
            let cell = row[y];
            if (isNaN(cell)) break computeSum;
            sum += cell;
        }
    }
    success = true;
 }
  // The break statements jump here. If we arrive here with success == false
 // then there was something wrong with the matrix we were given.
 // Otherwise, sum contains the sum of all cells of the matrix.


// Finally, note that a break statement, with or without a label, can not
// transfer control across function boundaries. You cannot label a
// function definition statement, for example, and then use that label
// inside the function