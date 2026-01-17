let display = document.getElementById('display');
let currentInput = '';
let previousInput = '';
let operation = null;

function appendToDisplay(value) {
    if (currentInput.length < 10) { 
        currentInput += value;
        display.value = currentInput;
    }
}

function setOperation(op) {
    if (currentInput === '') return;
    if (previousInput !== '') {
        calculate();
    }
    operation = op;
    previousInput = currentInput;
    currentInput = '';
}

function calculate() {
    let result;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);
    if (isNaN(prev) || isNaN(current)) return;
    switch (operation) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '*':
            result = prev * current;
            break;
        case '/':
            if (current === 0) {
                alert('Cannot divide by zero');
                return;
            }
            result = prev / current;
            break;
        default:
            return;
    }
    display.value = result;
    currentInput = result.toString();
    previousInput = '';
    operation = null;
}

function clearDisplay() {
    display.value = '';
    currentInput = '';
    previousInput = '';
    operation = null;
}

