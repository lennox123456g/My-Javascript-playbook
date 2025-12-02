//iterpreting strings ofjavascript source code using eval() global function to produce a value
eval("3 + 2")  //5

//egval is a security hole and never pass anystring from user to eval()
//webservers actually use the HTTP security policy header to disable eval() in the entire website
//it aeaccepts one argument 