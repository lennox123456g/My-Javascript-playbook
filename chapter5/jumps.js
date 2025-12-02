//mmakes interpreter to jump to a new location in the source code 
//while ereaks is for end of a loop
//continue makes the interpreter to  skip the rest of the the body of ca lop and 
// jump back to the top of the loop t begin a new iteration
//the return statement makes the interpreter  jump from a function invocation
//back to the code that invoked it and also supplies the value for the invokation
//the throw
//throw is used in generator functions and raises an eception,it is design to work with try/catch/finally statement used in exception handling

//LABELLED STATEMENTS 
identifier: statement  //the indentifier is a name 
//this can be refered to anywhere in the code 
//BREAK AND CONTINUE ARE THE ONLY JAVASCRIPT STATEMENTS THAT USE STATEMNT LABELS

//Examples 
mainloop: while(toke !== null){
    //code ommited 
    continue mainloop; // jump to the next iteration of the mainloop
}