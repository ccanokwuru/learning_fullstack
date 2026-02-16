function calculate(val1, sign, val2) {
  // return val1 sign val2;
  return eval(`${val1} ${sign} ${val2}`);
}

console.log(calculate(2, "%", 6));

function calculator(a, b, operation) {
  return operation(a, b);
}
function add(x, y) {
  return x + y;
}
function divide(x, y) {
  return x / y;
}
console.log(calculator(5, 3, divide));
