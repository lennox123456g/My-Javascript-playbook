function computeValue(portfolio){
    let total = 0.0; //initialising the total 

    for (let stock in portfolio){//for every stock in portfolio 
        let shares = portfolio[stock]; //assigning ll the stocks to be shares 
        let price = getQuote(stock); //look up share price 
        total += shares * price ; //add stock value to total value 
    }
    return total;
}
//OBJECTS ARE CALLED ASSOCIATIVE ARRAYS BECAUSE WHEN WE USE SQUARE BRACKET TO GET THEIR PROPRTY VALUES ,IT LOOKS LIKE ARRAYS BUT RATHER THER ARE NOT INDEXED BY NUMBERS BUT STRINGS 
