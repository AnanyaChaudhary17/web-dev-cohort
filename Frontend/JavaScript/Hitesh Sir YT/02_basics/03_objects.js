// singleton

// Object.create --> constructor method k through and yhi singleton bnta h

// object literals---

const mySym = Symbol("key1")

const JsUser = {
    name: "Ananya",
    [mySym]: "mykey1",
    age: 20,
    location: "Gurgoan",
    email: "ananya@google.com",
    isLoggedIn: false,
    lastLoginDays: ["Monday", "Saturday"]  
 }

 console.log(JsUser.email)
 console.log(JsUser["email"])
 console.log(JsUser[mySym]);

 JsUser.email = "ananya@chatgpt.com"
 console.log(JsUser.email);

//  Object.freeze(JsUser)
 JsUser.email = "ananya@microsoft.com" // after freeze no changes
 console.log(JsUser);

 JsUser.greeting = function() {
    console.log("Hello JS user");   
 }

 JsUser.greetingTwo = function() {
    console.log(`Hello JS user, ${this.name}`);   
 }

 console.log(JsUser.greeting());
 console.log(JsUser.greetingTwo());
 
 

 
 
 
 
 
 
 
 
 