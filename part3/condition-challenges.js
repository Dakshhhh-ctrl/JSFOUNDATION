let num1 = 3;
let num2 = 4;
console.log("this is upper code");

if (num1 > num2) {
  console.log("num1 is greater than num2");
} else {
  console.log("num1 is smaller than num2");
}
console.log("this is bottom code");

// checking if a string is equal to another string

let username = "ram";
let anotherusername = "ram";
if (username == anotherusername) {
  console.log("pick another username");
} else {
  console.log("Go with this username");
}

//checking if variable is number or not

let num = 4;
if (typeof num == "number") {
  console.log("yes,this is a number");
} else {
  console.log("no, this is not a number");
}

//checking if boolean is true or false

let isGame = false;
if (isGame) {
  console.log("Try another game");
} else {
  console.log("Try this game");
}

//checking if array is empty or not

let items = ["box", "game"];
console.log(items.length);
if (items.length == 0) {
  console.log("Array is Empty");
} else {
  console.log("Array is not Empty");
}
