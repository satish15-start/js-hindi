const accountId=144553
let accountEmail="satish12@gmail.com"
var accountPassword="12345"
accountCity="Jaipur" // It is possible but do not use it
let accountState;
//accountId=2 // Not allowed

/*
Prefer not to use var 
because of issue in block scope and functional scope
*/

//console.log(accountId);
accountEmail="hc#hc.com"
accountPassword="32312"
accountCity="Lucknow"
console.table([accountId, accountEmail, accountPassword ,accountCity,accountState])
