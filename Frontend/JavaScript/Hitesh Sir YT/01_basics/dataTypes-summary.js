// # Primitive => call by value
// 7 types : String, Number, Boolean, null, undefined, Symbol, BigInt

 const score = 100
 const scoreValue = 1100.3
 const isLogged = false
 const outsideTemp = null
 let userEmail;

 const id = Symbol('123')
 const anotherId = Symbol('123')

 console.log(id === anotherId);

//  const bigNumber = 238402749281938472n


// Reference (Non primitive)

// Array, Objects, Functions

const heros = ["shaktiman", "naagraj","doga"]
let myObj = {
    name: "ananya",
    age: 21,
}

const myFunction = function(){
    console.log("Hello world ");
    
}

console.log(typeof heros);

// ++++++++++++++++++++++++++++++++++++++++++++

// Stack (Primitive), Heap (Non-Primitive)

let myYoutubename = "ananyachaudharydotcom"

let anothername = myYoutubename
anothername = "codelab"

console.log(myYoutubename);
console.log(anothername);

let userOne = {
    email: "user@google.com",
    upi: "user@ybl"
}

let userTwo = userOne
userTwo.email = "ananya@google.com"

console.log(userOne.email);
console.log(userTwo.email);

