// Singleton
// Literals ki tarah declare karenege to singleton nhi banega . Constructor se banaega to humesha singleton banega

// Object literals
// Object.create --> Constructor wala tareeka

const mySym=Symbol("key1")

const JsUser={
name: "Satish",
"Full name": "Satish Yadav",
[mySym]: "MyKey1",
age: 21,
location: "Silchar",
email: "satish15@google.com",
isLoggedIn: false,
lastLoginDays: ["Monday","Saturday"],
}
// console.log(JsUser.name);
// console.log(JsUser["email"]); // Ye jo key hai ye string ke format me rhti hai system me so string ki tarah hi dena padega
// Yehi accha tareeka hai karne ka
// console.log(JsUser["Full name"]);
// console.log(JsUser[mySym]);
// console.log(typeof JsUser[mySym]);

JsUser.email="Satish12@chatgpt.com"
// console.log(JsUser["email"]);
//Object.freeze(JsUser) // Ab koi ched chad nhi kar skta
JsUser.email="Satish@facebook.com"
// console.log(JsUser);

JsUser.greeting=function(){
    console.log("Hello");
}
JsUser.greetingTwo=function(){
    console.log(`Hello JS User, ${this.name}`);
}
console.log(JsUser.greeting());
console.log(JsUser.greetingTwo());
