//const tinderUser=new Object()

 const tinderUser={}

tinderUser.id="123abc"
tinderUser.name="Sammy"
tinderUser.isLoggedIn=false
// console.log(tinderUser);

const regularUser={
    email:"some@gmail.com",
    fullname: {
        userFullName:{
            firstName:"Satish",
            lastName:"Yadav",
        }
    }
}
//console.log(regularUser.fullname.userFullName.firstName);

const obj1={
    1:"a",
    2:"b",
}
const obj2={
    3:"a",
    4:"b",
}
const obj4={
    5:"a",
    6:"b",
}

//const obj3= {obj1,obj2}
//const obj3=Object.assign({},obj1,obj2,obj4) // (target,sources)
const obj3={...obj1,...obj2} // Spread operator
// console.log(obj3);


const users=[
    {
        id:1,
        email:"s@gmail.com",
    },
     {
        id:1,
        email:"s@gmail.com",
    },
     {
        id:1,
        email:"s@gmail.com",
    },
]

// console.log(users[1].email);

// console.log(tinderUser);
// console.log(Object.keys(tinderUser)); // this is important
// console.log(Object.values(tinderUser));
// console.log(Object.entries(tinderUser));

// console.log(tinderUser.hasOwnProperty('isLoggedIn')); // check if it is there or not


//Destructuring
const course={
    coursename:"js in hindi",
    price: "999",
    courseInstructor:"Hitesh",
}
//course.courseInstructor
const {courseInstructor:Instructor}=course// baar baar likhne se avoid karne ke liye
console.log(Instructor); 

//JSON --> APIs JSON ke format me milti hai
// {
//     "name":"Satish",
//     "courseName":"JS in hindi",
//     "price":"Free",
// }

//APIs kai baar array ke form me bhi milegi
// [
//     {},
//     {},
//     {},
// ]