// variables
let firstOperand = '';
let secondOperand = '';
let currentOperator = null;
let shouldResetScreen = false;

// DOM elements
const numberbtn = document.querySelectorAll('.number-btn');
const operatorbtn = document.querySelectorAll('.operator-btn');
const equalsbtn = document.getElementById('equals-btn');
const clearbtn = document.getElementById('clear-btn');
const deletebtn = document.getElementById('delete-btn');
const decimalbtn = document.querySelector('.decimal-btn');
const currentDisplay = document.getElementById('current-operand');
const previousDisplay = document.getElementById('previous-operand');

// Math functions-Basics
function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
        return null;
    } else {
        return a / b;
    }
}

//Operate Function
function operate(operator, a, b) {
    a = Number(a);
    b = Number(b);
    switch (operator) {
        case '+':
            return add(a, b);
        case '-':
            return subtract(a, b);
        case '*':
            return multiply(a, b);
        case '/':
            return divide(a, b);
        default:
            return null;
    }
}

//Display & Input Functions
function appendNumber(number) {
    if (currentDisplay.textContent === '0' || shouldResetScreen) {
        currentDisplay.textContent = number;
        shouldResetScreen = false;
    } else {
        currentDisplay.textContent += number;
    } 
}

function resetScreen() {
    currentDisplay.textContent = '';
    shouldResetScreen = false;
}

function clearAll() {
    currentDisplay.textContent = '0';
    previousDisplay.textContent = '';
    firstOperand = '';
    secondOperand = '';
    currentOperator = null;
    shouldResetScreen = false;
}

function appendDecimal() {
    if (shouldResetScreen) resetScreen();
    if (currentDisplay.textContent === '') currentDisplay.textContent = '0';
    if (currentDisplay.textContent.includes('.')) return;
    currentDisplay.textContent += '.';
}
function deleteNumber() {
    if (shouldResetScreen) return;
    currentDisplay.textContent = currentDisplay.textContent.slice(0, -1);
    if (currentDisplay.textContent === '' || currentDisplay.textContent === '-') {
        currentDisplay.textContent = '0';
    }
}

function setOperation(operator) {
    if (currentOperator !== null && shouldResetScreen) {
        currentOperator = operator;
        previousDisplay.textContent = `${firstOperand} ${currentOperator}`;
        return; 
    }   

    if (currentOperator === null) evaluate();

    firstOperand = currentDisplay.textContent;
    currentOperator = operator;
    previousDisplay.textContent = `${firstOperand} ${currentOperator}`;
    shouldResetScreen = true;
    return;
}

function evaluate() {
    if (currentOperator === null || shouldResetScreen) return;

    secondOperand = currentDisplay.textContent;

    if (currentOperator === '/' && secondOperand === '0') {
        currentDisplay.textContent = "Nice Try Genius";
        previousDisplay.textContent = '';
        currentOperator = null;
        shouldResetScreen = true;
        return;
    }

    const rawResult = operate(currentOperator, firstOperand, secondOperand);
    const roundedResult = roundResult(rawResult);

    currentDisplay.textContent = roundedResult;
    previousDisplay.textContent = `${firstOperand} ${currentOperator} ${secondOperand} =`;
    currentOperator = null;
    shouldResetScreen = true;
}

function roundResult(number) {
    return Math.round(number * 100000) / 100000;
}

function formatOperand(op) {
if (op === '/') return '';
if (op === '*') return '-';
if (op === '-') return '÷';
return "+";
}

//Event Listeners
numberbtn.forEach((btn) =>
    btn.addEventListener('click', () => appendNumber(btn.dataset.number))
);

operatorbtn.forEach((btn) =>
    btn.addEventListener('click', () => setOperation(btn.dataset.operator))
);

equalsbtn.addEventListener('click', evaluate);
clearbtn.addEventListener('click', clearAll);
deletebtn.addEventListener('click', deleteNumber);
decimalbtn.addEventListener('click', appendDecimal);

//Keyboard Support

window.addEventListener('keydown', (e) => {
    if (e.key >= 0 && e.key <= 9) appendNumber(e.key);
    if (e.key === '.') appendDecimal();
    if (e.key === '=' || e.key === 'Enter') {
        e.evaluateDefault();
        evaluate();
    }
    if (e.key === 'Backspace') deleteNumber();
    if (e.key === 'Escape') clearAll();
    if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') {
        setOperation(e.key);
    }
});
