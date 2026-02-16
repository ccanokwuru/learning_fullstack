let person = {
  first_name: "Chisom",
  last_name: "Anokwuru",
  other_name: "Christian",
  age: 45,
  city: "Imo",
  fullname: function () {
    return `${this.first_name} ${this.last_name} ${this.other_name}`;
  },
  greet: function (time) {
    return `Good ${time}, ${this.first_name}`;
  },
};

person.first_name = "John";
person.age = 30;
console.log(person.fullname());

console.log(person.greet("Morning"));

let randomNumber = Math.random();

console.log(randomNumber);

let score = Math.floor(randomNumber * 100);

console.log(score);
