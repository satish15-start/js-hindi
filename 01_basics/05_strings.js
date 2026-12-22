const name="satish" // This is primitive it's typeof is string
const repoCount=50
//console.log(name+repoCount+" value"); // This is outdated

//console.log(`Hello my name is ${name} and my repo count is ${repoCount}`); //String interpolation

const gameName=new String('Satish-hc') // This is a object typeof string
// console.log(typeof gameName);

// console.log(gameName[0]); // Key value pair hai
// console.log(gameName.__proto__);

// console.log(gameName.length);
// console.log(gameName.toUpperCase());
// console.log(gameName.charAt(5));
// console.log(gameName.indexOf('t'));
// Saare method ek baar go through kar lena hai

const newString=gameName.substring(0,4) // start index and last index excluded
// console.log(newString);

const anotherString=gameName.slice(-8,4) // Slice me negative values de skte hain substring me nhi
// console.log(anotherString);

const newStringOne="   Satish   "
// console.log(newStringOne);
// console.log(newStringOne.trim()); //Starting and end spaces ko hata deta hai

const url="https:/satish.com/satish%20yadav"
// console.log(url.replace('%20','-'));
// console.log(url.includes('satish'))

// console.log(gameName.split('-'));
 