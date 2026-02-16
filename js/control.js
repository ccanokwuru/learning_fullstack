let age = 16;
if (age >= 18) {
  console.log("You are an adult");
} else {
  console.log("You are a minor");
}

// function greet(time) {
//   if (time < 12) {
//     return "Good Morning";
//   } else if (time < 18) {
//     return "Good Afternoon";
//   } else {
//     return "Good Evening";
//   }
// }

function greet(time) {
  let salute = "Good Day";
  if (time < 12) {
    salute = "Good Morning";
  }
  if (time < 18) {
    salute = "Good Afternoon";
  }
  if (time >= 18) {
    salute = "Good Evening";
  }
  return salute;
}

console.log(greet(10));
