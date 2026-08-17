let currentNumber = "";
let previousNumber = "";
let operator = "";

const currentDisplay = document.getElementById("current-display");
const previousDisplay = document.getElementById("previous-display");


// Add numbers to the display
function appendNumber(number) {

    // Prevent multiple decimal points
    if (number === "." && currentNumber.includes(".")) {
        return;
    }

    // Prevent starting with multiple zeros
    if (currentNumber === "0" && number !== ".") {
        currentNumber = "";
    }

    currentNumber += number;

    updateDisplay();
}


// Choose arithmetic operator
function chooseOperator(selectedOperator) {

    if (currentNumber === "" && previousNumber === "") {
        return;
    }

    // If an operator already exists, calculate first
    if (previousNumber !== "" && currentNumber !== "") {
        calculate();
    }

    if (currentNumber !== "") {
        previousNumber = currentNumber;
        currentNumber = "";
    }

    operator = selectedOperator;

    updateDisplay();
}


// Calculate the result
function calculate() {

    if (previousNumber === "" || currentNumber === "" || operator === "") {
        return;
    }

    let previous = parseFloat(previousNumber);
    let current = parseFloat(currentNumber);

    let result;

    switch (operator) {

        case "+":
            result = previous + current;
            break;

        case "-":
            result = previous - current;
            break;

        case "*":
            result = previous * current;
            break;

        case "/":

            if (current === 0) {
                currentDisplay.textContent = "Cannot divide by 0";
                previousDisplay.textContent = "";
                currentNumber = "";
                previousNumber = "";
                operator = "";
                return;
            }

            result = previous / current;
            break;

        default:
            return;
    }

    currentNumber = result.toString();
    previousNumber = "";
    operator = "";

    updateDisplay();
}


// Clear calculator
function clearCalculator() {

    currentNumber = "";
    previousNumber = "";
    operator = "";

    updateDisplay();
}


// Delete the last number
function deleteNumber() {

    currentNumber = currentNumber.slice(0, -1);

    updateDisplay();
}


// Update calculator screen
function updateDisplay() {

    currentDisplay.textContent = currentNumber || "0";

    if (previousNumber !== "" && operator !== "") {

        let displayOperator = operator;

        if (operator === "*") {
            displayOperator = "×";
        }

        if (operator === "/") {
            displayOperator = "÷";
        }

        previousDisplay.textContent =
            `${previousNumber} ${displayOperator}`;

    } else {

        previousDisplay.textContent = "";
    }
}


// Keyboard support
document.addEventListener("keydown", function(event) {

    const key = event.key;

    // Numbers
    if (!isNaN(key) || key === ".") {
        appendNumber(key);
    }

    // Operators
    if (key === "+") {
        chooseOperator("+");
    }

    if (key === "-") {
        chooseOperator("-");
    }

    if (key === "*") {
        chooseOperator("*");
    }

    if (key === "/") {
        event.preventDefault();
        chooseOperator("/");
    }

    // Enter or =
    if (key === "Enter" || key === "=") {
        calculate();
    }

    // Escape = Clear
    if (key === "Escape") {
        clearCalculator();
    }

    // Backspace = Delete
    if (key === "Backspace") {
        deleteNumber();
    }

});