//1.
function Person(name, age) {
  this.name = name;
  this.age = age;
}

function car(make, model) {
  this.make = make;
  this.model = model;
}
let myCar = new car("Toyota", "Fortuner");
console.log(myCar);

let myNewCar = new car("bmw", "M4 COMP");
console.log(myNewCar);

//2.
function tea(Type) {
  this.Type = Type;
  this.describe = function () {
    return `This is a cup of ${this.Type}`;
  };
}
let lemonTea = new tea("lemon Tea");
console.log(lemonTea.describe());

//3.

function Animal(Species) {
  this.Species = Species;
}
Animal.prototype.sound = function () {
  return `${this.Species} makes a sound`;
};
let dog = new Animal("Dog");
console.log(dog.sound());

let cat = new Animal("Cat");
console.log(cat.sound());

//4.

function Drink(name) {
  if (!new.target) {
    throw new Error("Drink must be called with new keyword");
  }
  this.name = name;
}
let tea = new Drimk("tea");
let coffee = Drink("Coffee");
