const accountId = 144553
let accountEmail = "chaudharyananya171@gamil.com"
var accountPassword = "12345"
accountCity = "Gurgaon"
let accountState;

// accountId = 2 //not allowed

accountEmail = "ac@ac.com"
accountPassword = "2119344"
accountCity ="Jaipur"

console.log(accountId);

/*
Prefer not to use var
because of issue in block scope and functional scope 
*/

console.table([accountId, accountEmail, accountPassword, accountCity, accountState])


