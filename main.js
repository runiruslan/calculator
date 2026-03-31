const expressionDisplay = document.querySelector(".display-expression");
const resultDisplay = document.querySelector(".display-result");
const buttons = document.querySelectorAll(".btn");

let firstValue = "";
let secondValue = "";
let operator = null;
let shouldResetSecond = false;

function updateDisplay() {
    if (operator === null) {
        expressionDisplay.textContent = firstValue || "0";
        resultDisplay.textContent = firstValue || "0";
    } else {
        expressionDisplay.textContent = `${firstValue} ${operator} ${secondValue}`.trim();
        resultDisplay.textContent = secondValue || firstValue || "0";
    }
}

function clearCalculator(){
    firstValue = "";
    secondValue = "";
    operator = null;
    shouldResetSecond = false;

    expressionDisplay.textContent = "0";
    resultDisplay.textContent = "0";
}

function appendNumber(number) {
    if (operator === null) {
        if (number === "." && firstValue.includes(".")) return;

        if (number === "." && firstValue === "") {
            firstValue = "0.";
        } else {
            firstValue += number;
        }
    }
     else {
        if (shouldResetSecond) {
            secondValue = "";
            shouldResetSecond = false;
        }

        if (number === "." && secondValue.includes(".")) return;

        if (number === "." && secondValue === "") {
            secondValue = "0.";
        } else {
            secondValue += number;
        }
    }

    updateDisplay();
}

function chooseOperator(newOperator){
    if (firstValue === "") return;

    if (operator !== null && secondValue !== "") {
        calculate();
    }

    operator = newOperator;
    shouldResetSecond = false;
    updateDisplay();
}

function calculate() {
    if (firstValue === "" || operator === null || secondValue === "") return;

    const num1 = Number(firstValue);
    const num2 = Number(secondValue);
    let result;

    if (operator === "+") {
        result = num1 + num2;
    } 
    else if (operator === "−") {
        result = num1 - num2;
    } 
    else if (operator === "×") {
        result = num1 * num2;
    } 
    else if (operator === "÷") {
        if (num2 === 0) {
            expressionDisplay.textContent = `${firstValue} ÷ ${secondValue}`;
            resultDisplay.textContent = "Error";
            firstValue = "";
            secondValue = "";
            operator = null;
            return;
        }

        result = num1 / num2;
    }

    result = Number(result.toFixed(10)).toString();

    expressionDisplay.textContent = `${firstValue} ${operator} ${secondValue} =`;
    resultDisplay.textContent = result;

    firstValue = result;
    secondValue = "";
    operator = null;
    shouldResetSecond = true;
}

function squareRoot() {
    if (operator !== null && secondValue !== "") {
        const value = Number(secondValue);

        if (value < 0) {
            resultDisplay.textContent = "Error";
            return;
        }

        const oldValue = secondValue;
        secondValue = Number(Math.sqrt(value).toFixed(10)).toString();
        expressionDisplay.textContent = `√(${oldValue})`;
        resultDisplay.textContent = secondValue;
        return;
    }

    if (firstValue === "") return;

    const value = Number(firstValue);

    if (value < 0) {
        resultDisplay.textContent = "Error";
        return;
    }

    const oldValue = firstValue;
    const result = Number(Math.sqrt(value).toFixed(10)).toString();

    expressionDisplay.textContent = `√(${oldValue})`;
    resultDisplay.textContent = result;

    firstValue = result;
    secondValue = "";
    operator = null;
}

function percent() {
    if (operator !== null && secondValue !== "") {
        const base = Number(firstValue);
        const percentValue = Number(secondValue);

        secondValue = ((base * percentValue) / 100).toString();
        updateDisplay();
        return;
    }

    if (firstValue === "") return;

    firstValue = (Number(firstValue) / 100).toString();
    updateDisplay();
}

buttons.forEach((button) => {
    button.addEventListener("click", () => {
        const value = button.textContent.trim();

        if (!isNaN(value) || value === ".") {
            appendNumber(value);
        } 
        else if (value === "+" || value === "−" || value === "×" || value === "÷") {
            chooseOperator(value);
        } 
        else if (value === "=") {
            calculate();
        } 
        else if (value === "C") {
            clearCalculator();
        } 
        else if (value === "√") {
            squareRoot();
        } 
        else if (value === "%") {
            percent();
        }
    });
});

clearCalculator();