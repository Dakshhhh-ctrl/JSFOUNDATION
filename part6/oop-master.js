//1.
let car = {
  make: "Toyota",
  model: "Hellfire",
  year: 2023,
  start: function () {
    return `${this.model} car got constructed in ${this.year}`;
  },
};
console.log(car.start());

//2.

function Person(name, age) {
  this.name = name;
  this.age = age;
}
let john = new Person("John", 19);
console.log(john.name);
console.log(john.age);

//3.

function Animal(type) {
  this.type = type;
}
Animal.prototype.speak = function () {
  return `${this.type} makes a sound`;
};
Array.prototype.daksh = function () {
  return `custom method ${this}`;
};
let array = [1, 2, 3];
console.log(array.daksh());
let newArray = [1, 2, 3, 4, 5];
console.log(newArray.daksh());

//4.

class vehicle {
  constructor(make, model) {
    this.make = make;
    this.model = model;
  }
  start() {
    return `${this.model} is a car from ${this.make}`;
  }
}
class Car extends vehicle {
  drive() {
    return `${this.make} : This is an example of inheritance`;
  }
}
let myCar = new Car("Mahindra", "Thar");
console.log(myCar.drive());
console.log(myCar.start());

let newVehicle = new vehicle("toyota", "fortuner");
console.log(newVehicle.model);

//Encapsulation

class BankAccount {
  #balance = 0;
  deposit(amount) {
    this.#balance += amount;
    return this.#balance;
  }
  getBalance() {
    return `$ ${this.#balance}`;
  }
}
let account = new BankAccount();
console.log(account.getBalance());

// Abstraction

class CoffeeMachine {
  start() {
    return "Starting the machine...";
  }
  brewCoffee() {
    return "brewing coffee...";
  }

  PressStartButton() {
    let msgone = this.start();
    let msgtwo = this.brewCoffee();
    return `${this.msgone} + ${this.msgtwo}`;
  }
}

let myMachine = new CoffeeMachine();
console.log(myMachine.start());
console.log(myMachine.brewCoffee());
console.log(myMachine.PressStartButton());

//Polymorphism

class bird {
  fly() {
    return `flying...`;
  }
}

class penguin extends bird {
  fly() {
    return `Penguins can't fly`;
  }
}
let Bird = new bird();
let Penguin = new penguin();
console.log(Bird.fly());
console.log(Penguin.fly());

// static method

class Calculator {
  static add(a, b) {
    return a + b;
  }
}
console.log(Calculator.add(5, 5));

// Getters and Setters

class Employee {
  #salary;
  constructor(name, salary) {
    if (salary < 0) {
      throw new Error("Salary cannot be negative");
    }
    this.name = name;
    this.#salary = salary;
  }
  get salary() {
    return `You are not allowed to see salary`;
  }
  set salary(value) {
    if (value < 0) {
      console.error("invalid salivary");
    } else {
      this._salary = value;
    }
  }
}
let emp = new Employee("Alice", -5000);
console.log(emp._salary);
