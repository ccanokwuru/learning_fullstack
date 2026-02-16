// basic function
function greet() {
  console.log("Hello World!");
}

greet();

// function with parameters
function salute(name) {
  console.log("Hello " + name);
}

salute("Chisom");

function fullname(firstName, lastName) {
  const name = `${firstName} ${lastName}`.toUpperCase();
  console.log(name);
}

console.log(fullname("Chisom", "Christian"));

function getFullname(firstname, lastname) {
  const name = `${firstname} ${lastname}`.toUpperCase();

  return name;
}

console.log(getFullname("Christian", "Anokwuru"));
