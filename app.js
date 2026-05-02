function calc(a, b, prop) {
  switch (prop) {
    case "add":
      return a + b;

    case "subtract":
      return a - b;

    case "multiply":
      return a * b;

    case "divide":
      return a / b;
  }
}

console.log(calc(29, 3, "add"));

function calc(a, b, prop) {
  switch (prop) {
    case "+":
      return a + b;

    case "-":
      return a - b;

    case "*":
      return a * b;

    case "/":
      return a / b;
  }
}

console.log(calc(32, 4, "*"))