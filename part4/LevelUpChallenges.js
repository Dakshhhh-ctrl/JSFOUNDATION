//1. Write a 'For' Loop that Loops through the array ["green tea","black tea","chai","oolong tea"] and stops the loop when it finds "chai". Store all teas before "chai" in a new array named 'selectedTeas'
let selectedTeas = [];
let Teas = ["green tea", "black tea", "chai", "oolong tea"];
for (let i = 0; i < Teas.length; i++) {
  if (Teas[i] == "chai") {
    break;
  }
  selectedTeas.push(Teas[i]);
}
console.log(selectedTeas);

/*
2.Write a 'for ' loop that loops through the array ["London","New York", "Paris", "Berlin"] and skips "Paris"
Store the other cities in a new array named 'visitedCities'
*/

let cities = ["London", "New York", "Paris", "Berlin"];
let visitedCities = [];

for (let j = 0; j < cities.length; j++) {
  if (cities[j] == "Paris") {
    continue;
  }
  visitedCities.push(cities[j]);
}
console.log(visitedCities);

/*
3.Use a 'For-of' loop to iterate through the array [1,2,3,4,5] and stop when the number '4' is found.
Store the numbers before '4' in an array named 'smallNumbers'
*/

let numbers = [1, 2, 3, 4, 5];
let smallNumbers = [];
for (const num of numbers) {
  if (num == 4) {
    break;
  }
  smallNumbers.push(num);
}
console.log(smallNumbers);

/*
4.Use a 'for-of' loop to iterate through the array ["chai","green tea" , "herbal tea", "Black tea"] and skip "herbal tea"
Store the other teas in an array named prefferedTeas
*/

let prefferedTeas = [];
let Mytea = ["chai", "green tea", "herbal tea", "Black tea"];
for (const Teacollection of Mytea) {
  if (Teacollection == "herbal tea") {
    continue;
  }
  prefferedTeas.push(Teacollection);
}
console.log(prefferedTeas);
/*
5.Use a 'for-in' loop to loop through an object containing city populations.
Stop the loop when the population of "Berlin" is found and store all previous cities populations in a new object named 'cityPopulations'
let citiesPopulation = {
   "london": 890000,
   "New York": 840000,
   "Paris": 2200000,
   "Berlin": 350000

}
*/
let citiesPopulation = {
  london: 890000,
  "New York": 840000,
  Berlin: 350000,
  Paris: 2200000,
};
let cityNewPopulations = {};
//console.log(Object.values(citiesPopulation));
for (const city in citiesPopulation) {
  if (city == "Berlin") {
    break;
  }
  //key = value
  cityNewPopulations[city] = citiesPopulation[city];
}
console.log(cityNewPopulations);
/*
6. Use a 'for-in' loop to loop through an object containing city populations.
Skip any city with a population below 3 million and store the rest in a new object named 'largeCties'
let worldcities ={"sydney":500000,"tokyo":900000,"Berlin":6700000,"Paris": 590000}
*/

let worldcities = {
  sydney: 500000,
  tokyo: 900000,
  Berlin: 6700000,
  Paris: 590000,
};
let largeCties = {};
for (const city in worldcities) {
  if (worldcities[city] < 3000000) {
    continue;
  }
  largeCties[city] = worldcities[city];
}
console.log(largeCties);

/*
7.Write a ForEach loop that iterates through the array ["earl grey" , "green tea","chai","oolong tea"]
stop the loop when "chai" is found, and store all previous tea types in an array named availableTeas
*/

let teaCollection = ["earl grey", "green tea", "chai", "oolong tea"];
let availableTeas = [];
teaCollection.forEach(function (tea) {
  if (tea == "chai") {
    return;
  }
  availableTeas.push(tea);
});
console.log(availableTeas);

/*
8.Write a 'forEach' loop that iterates through the array ["Berlin","Tokyo","Sydney","Paris"] Skip "Sydney" and 
store the other cities in a new array named 'traveledCities'
*/

let myWorldCities = ["Berlin", "Tokyo", "Sydney", "Paris"];
let traveledCities = [];
myWorldCities.forEach((city) => {
  if (city == "Sydney") {
    return;
  }
  traveledCities.push(city);
});
console.log(traveledCities);

/*
9.Write a 'for' loop that iterates through the array [2,5,7,9].
Skip the value '7' and multiply the rest by 2.Store the results in a new array named 'doubleNumbers'
*/

let mynum = [2, 5, 7, 9];
let doubleNumbers = [];
for (let j = 0; j < mynum.length; j++) {
  if (mynum[j] == 7) {
    continue;
  }

  doubleNumbers.push(mynum[j] * 2);
}
console.log(doubleNumbers);

/*
10.Use a 'For-of' loop to iterate through the array ["chai","green tea","black tea","jasmine tea","herbal tea"]
and stop when the length of the current tea name is greater than 10.
Store the teas iteraed over in an array named 'shortTeas'
*/

newTea = ["chai", "green tea", "black tea", "jasmine tea", "herbal tea"];
shortTeas = [];
for (const teaCollection of newTea) {
  if (teaCollection.length > 10) {
    break;
  }
  shortTeas.push(teaCollection);
}
console.log(shortTeas);
