import {
  add,
  subtract,
  multiply,
  divide,
  modulus
} from './calculator.js';

const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const result = document.getElementById("result");

window.calculate = function(operation) {
  const a = Number(num1.value);
  const b = Number(num2.value);

  let answer;

  switch(operation) {
    case "add":
      answer = add(a, b);
      break;
    case "sub":
      answer = subtract(a, b);
      break;
    case "mul":
      answer = multiply(a, b);
      break;
    case "div":
      answer = divide(a, b);
      break;
    case "mod":
      answer = modulus(a, b);
      break;
  }

  result.innerHTML = "Result: " + answer;
}