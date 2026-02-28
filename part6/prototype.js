let computer = { cpu: 12 };
let MAC = { screen: "HDR", __proto__: computer };
//console.log(`lenovo`, MAC.__proto__);

let GenericCar = { tyres: 4 };
let tesla = { mode: "electric", Driver: "AI" };
Object.setPrototypeOf(tesla, GenericCar);
console.log(`Tesla`, Object.setPrototypeOf(tesla));
console.log(`Tesla`, Object.setPrototypeOf(GenericCar));
