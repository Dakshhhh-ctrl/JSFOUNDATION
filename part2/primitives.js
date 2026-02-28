let balance = 12000;
let anotherBalance = new Number(120000);
console.log(typeof balance);
console.log(typeof anotherBalance);

//boolean

let isActive = true;
let isReallyActive = new Boolean(true); //not recommended
console.log(typeof isActive);
console.log(typeof isReallyActive);

//null and undefined

let firstname = null;
let lastname;
console.log(firstname);
console.log(lastname);

//String
let String = "hello";
let username = "daksh";
let greeting = String + " " + "daksh";
console.log(greeting);
let GreetMessage = `Hello ${username} !`;
console.log(GreetMessage);
let demo = `value is ${2 * 2}`; 
console.log(demo);

//Symbol

let sm1 = Symbol("daksh");
console.log(sm1);

