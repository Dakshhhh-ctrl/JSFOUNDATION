// example 1
let hold = document.getElementById("changeTextButton");
console.log(hold);
addEventListener("click", function () {
  let paragraph = document.getElementById("myParagraph");
  paragraph.textContent = "Paragraph is Changed";
});

// example 2
document.getElementById("highlightFirstCity");
addEventListener("click", function () {
  let citiesList = document.getElementById("citiesList");
  citiesList.firstElementChild.classList.add("highlight");
});

// example 3
document.getElementById("changeOrder");
addEventListener("click", function () {
  let coffeeType = document.getElementById("coffeeType");
  coffeeType.textContent = "Espresso";
  coffeeType.style.backgroundColor = "brown";
  coffeeType.style.padding = "3px";
});

// example 4
document.getElementById("addNewItem");
addEventListener("click", function () {
  let newItem = document.createElement("li");
  newItem.textContent = "Eggs";

  document.getElementById("ShoppingList").appendChild(newItem);
});

// example 5

document.getElementById("removeLastTask");
addEventListener("click", function () {
  let taskList = document.getElementById("taskList");
  if (taskList.lastElementChild) {
    // Check if there is a last child
    taskList.lastElementChild.remove();
  }
});

// example 6

document.getElementById("clickMeButton").addEventListener("click", function () {
  // click,doubleclick,mouseover,etc
  alert("hello");
});

// example 7

document.getElementById("teaList").addEventListener("click", function (event) {
  if (event.target && event.target.matches(".teaItem")) {
    alert("You selected:" + event.target.textContent);
  }
});

// example 8

document
  .getElementById("FeedbackForm")
  .addEventListener("submit", function (event) {
    event.preventDefault();
    let feedback = document.getElementById("feedbackInput").value;
    console.log(feedback);
    document.getElementById(
      "feedbackDisplay"
    ).textContent = `feedback is ${feedback}`;
    feedback.backgroundColor = "pink";
  });

// example 9
document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("domStatus").textContent = "DOM Fully Loaded";
});

// example 10

document
  .getElementById("toggleHighlight")
  .addEventListener("click", function () {
    let descriptionText = document.getElementById("descriptionText");
    descriptionText.classList.toggle("highlight");
  });
