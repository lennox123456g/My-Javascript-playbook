//delete only operates on the property 
delete book.author //here the book object has lost the author property 

delete book["main title "]//even the main title 

//It only deletes own properties and not inherited ones 