const marvel_heros=["thor","ironman","spiderman"]
const dc_heros=["superman","flash","batman"]

//marvel_heros.push(dc_heros) // array ke andar array aa jayega
// Push humara existing array pe hi kaam kar deta hai
// Concat do array ko merge karta hai aur ek naya array me deta hai
// console.log(marvel_heros);
// console.log(marvel_heros[3][2]);
// const allHeros=marvel_heros.concat(dc_heros)
// console.log(allHeros);

// Spread operator
const all_new_heros=[...marvel_heros,...dc_heros]
// console.log(all_new_heros);

const another_array=[1,2,3,[4,5,6],7,[6,7,[4,5]]]
const real_another_array=another_array.flat(Infinity) // kitni depth tak recursive arrays hain wo dedo but safe side infinity dete hain
// console.log(real_another_array);


// console.log(Array.isArray("Satish")); // check if array
// console.log(Array.from("Satish"));// convert into array
// console.log(Array.from({name:"Satish"})); //Interesting 
//Keys se banana hai ya values se ye pata nhi hota isliye khaali array de deta hai

let score1=100
let score2=200
let score3=300
console.log(Array.of(score1,score2,score3));

