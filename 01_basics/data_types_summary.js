// # Primitive -> these are call by value

// 7 types : String , Number , Boolean , Null , Undefined , Symbol , BigInt

const score=100
const scoreValue=100.3
const isLoggedIn=false
const outsideTemp=null
let userEmail;

const id=Symbol('123')
const anotherId=Symbol('123')
//console.log(id===anotherId);

const bigNumber=3243234534n //Bigint

//Javascript is dynamically typed language . This means that variable types are determined at runtime, and you do not need to explicitly declare the type of a variable before using it.

// #Reference (Non Primitive)

// Array , Objects , Functions

//Array
const heros=["ironman","thor","cap"]

//Object
let myObj={
    name:"Satish",
    age:21,
}

//Functions
const myFunction=function(){
console.log("Hello World");
}

// console.log(typeof bigNumber);
// console.log(typeof outsideTemp);
// console.log(typeof myFunction);
// console.log(typeof heros);


//****************Memory ***************/

// Stack(Primitive) , Heap(Non-primitive)

let myYoutubeName="Satish"
let anotherName=myYoutubeName
anotherName="chai"
console.log(myYoutubeName);
console.log(anotherName);

let userOne={
    email:"user@gmail.com",
    upi:"user@ybl",
}
let userTwo=userOne

userTwo.email="satish@google.com"

console.log(userOne.email);
console.log(userTwo.email);