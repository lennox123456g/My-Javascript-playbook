//awaiting multiple promises 
//rewriting the getJSON promise 
async function getJSON(url){
    let response = await fetch(url);
    let body = await response.json;
    return body;
}

//Now sippose we want to fetch  2 json values with this 
let value1  = await getJSON(url1);
let value2 = await getJSON(url2);

//but non of the values depend on each other so these code is unnnecessarily sequential 
//so we can  refactor this using promise.all()

let [value1, value2] = await Promise.all([getJSON(url1), getJSON(url2)])