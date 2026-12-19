let score=undefined
console.log(typeof (score));
let valueInNumber=Number (score)
console.log(typeof (valueInNumber));
console.log(valueInNumber); //NaN not a number   // NaN ka typeof number hi hota hai
                             //Null ke case me 0 dega
                            //Undefined me NaN hi aayega
// "33" => 33
// "33abc" => NaN
// "null" => 0
// "undefined" => NaN
// true=>1 , false=>0

let isLoggedIn="satish"
let booleanIsLoggedIn=Boolean(isLoggedIn)
console.log(booleanIsLoggedIn);

// 1=>true , 0=>false
// "" empty string => false , "satish" string => true

let someNumber=33
let stringNumber=String(someNumber)
console.log(stringNumber);
console.log(typeof(stringNumber));
