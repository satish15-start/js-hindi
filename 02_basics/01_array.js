//const myArray=[0,1,2,3,4,5,true,"Satish"] different data types in a single array ho skta hai
const myArray=[0,1,2,3,4,5]
//console.log(myArray[0]);
// Shallow copy ->same references
// Deep copy -> does not share the same refeneces

const myHeros=["thor","cap","ironman"]
const myArr2=new Array(1,2,3,4)

// Array Methods

// myArray.push(6);
// console.log(myArray);
// myArray.push(7)
// myArray.pop()
// console.log(myArray);

//myArray.unshift(9)// 9 array ke start me add ho jayega
//myArray.shift() // shuru wala gayab ho jayega
// console.log(myArray.includes(9)); 
// console.log(myArray.indexOf(9));

// const newArr=myArray.join() //type change hua hai string me kar diya hai convert
// console.log(myArray);
// console.log(newArr);
// console.log(typeof newArr);
// console.log(typeof myArray);

// slice,splice

console.log("A ",myArray);
const myn1=myArray.slice(1,3) // index 1 se index 3 tak 3 ko exclude karte hue
console.log(myn1);
console.log("B ",myArray);

const myn2=myArray.splice(1,3) // splice original array ko jo index given hai jaise 1 and 3 to 1 se leke 3 tak ke including 3 alag karega and remaining bach jayega original array me
console.log("C ",myArray);
console.log(myn2);