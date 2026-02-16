let by_id = document.getElementById("id");
let by_class = document.getElementsByClassName("class");
let by_query = document.querySelector("p");

console.log({
  by_id,
  by_class,
  by_query,
});

by_id.textContent += "something new";

let counter = document.getElementById("counter");

let clicked = 0;

function count() {
  clicked++;
  counter.textContent = clicked;
}

let number = 0;
console.log(number++);
number = 0;
console.log(++number);
number = 0;
console.log((number += 1));
