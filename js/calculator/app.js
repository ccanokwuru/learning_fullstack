// the calculator input string
let string = "";
// all calculator input buttons
let buttons = document.querySelectorAll(".cal-input");
// calculator output screen
let screen = document.querySelector(".screen");

// console.log(buttons)
// handle inputs
// for every button that is part of our calculator inputs
Array.from(buttons).forEach((buttons) => {
  // if a specific button is clicked lets handle it
  buttons.addEventListener("click", (event) => {
    // NOTE:
    // all input values are controlled by the data-num attribute

    // console.log(event.target.innerHTML)
    // if = button is clicked
    // let's evaluate the input
    if (event.target.hasAttribute("data-equal")) {
      string = string
        .replaceAll("×", "*")
        .replaceAll("÷", "/")
        .replaceAll("−", "-") // optional: handle minus sign
        .replaceAll("%", "/100"); // optional: handle percent
      string = eval(string);
    }

    // if AC button is clicked
    // let's clear the inputs
    else if (event.target.hasAttribute("data-clear")) {
      string = "";
    }

    // if delete / backspace button is clicked
    // let's clear the last input
    else if (event.target.hasAttribute("data-delete")) {
      string = string.slice(0, -1);
    }

    // if negative value / absolute valu button clicked
    // let's wrap the numbers in a -() else remove it from -()
    else if (event.target.hasAttribute("data-negate")) {
      console.log("...negate values pressed");

      // Find the last number (sequence of digits, decimals, parentheses)
      const match = string.match(/([\(]*)([-(]*\d*\.?\d*\)*)(?!.*\d)/);

      if (!match) return;

      const lastNumber = match[2];
      const before = string.slice(0, match.index);
      const after = string.slice(match.index + lastNumber.length);

      // Check if already wrapped like -(num)
      const isNegated = /^\-\((.*)\)$/.test(lastNumber);

      if (isNegated) {
        // Remove the wrapping
        const inner = lastNumber.match(/^\-\((.*)\)$/)[1];
        string = before + inner + after;
      } else {
        // Wrap the last number
        string = before + `-(${lastNumber})` + after;
      }
    }

    // else,
    // let's just render the value of the button
    else {
      if (event.target.hasAttribute("data-num")) {
        string += event.target.innerHTML;
      }
    }

    // string.replaceAll("null", "");
    console.log({ string });
    screen.value = string;
  });
});

function sanitizeStringession(string) {
  return string
    .replaceAll("×", "*")
    .replaceAll("÷", "/")
    .replaceAll("−", "-") // optional: handle minus sign
    .replaceAll("%", "/100"); // optional: handle percent
}
