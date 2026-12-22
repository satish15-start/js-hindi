// Dates
 
// 01 Jan 1970
let myDate= new Date()
// console.log(myDate.toString()); // date and time
// console.log(myDate.toDateString()); // date only
// console.log(myDate.toLocaleString()); // Isse date and time is normal format
// console.log(typeof myDate); // Object

// let myCreatedDate=new Date(2026,0,23)
//let myCreatedDate=new Date(2026,0,23,5,6)
//let myCreatedDate=new Date("2026-05-23")
//console.log(myCreatedDate.toDateString())
//console.log(myCreatedDate.toLocaleString());
let myCreatedDate=new Date("01-14-2026")
let myTimeStamp=Date.now()
// console.log(myTimeStamp) ; // Ye milli seconds me time dega
// console.log(myCreatedDate.getTime());
//console.log(Math.floor(myTimeStamp/1000)); // Ye seconds me laane ke liye hai

let newDate=new Date()
// console.log(newDate);
// console.log(newDate.getMonth()+1); // Month start from 0 to 11
// console.log(newDate.getFullYear());
// console.log(newDate.getDate());
// console.log(newDate.getDay());
// console.log(`The day is ${newDate.getDay()} and the month is ${newDate.getMonth()+1} and the year is ${newDate.getFullYear()}`);

newDate.toLocaleString('default', {
    weekday: "long",
    timeZone: "Asia/Kolkata",
})