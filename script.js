const buttons = document.querySelectorAll('.btn');
const display = document.querySelector('.input-area');

let currentInput = '';
let storedValue = null;
let operator = null;

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.value;
        if(button.classList.contains('operator')){
            storedValue = currentInput;
            operator = value;
            currentInput = '';
            return;
        }

        if(button.classList.contains('equal')){
            if(storedValue === null || operator === null || currentInput === '') return;

            const result = calculate(storedValue, currentInput, operator);
            currentInput = String(result);
            storedValue = null;
            operator = null;

            display.textContent = currentInput;
            return;
        } 

        currentInput += value;
        display.textContent = currentInput;
    });
});

function calculate(a, b, operator){
    const num1 = Number(a);
    const num2 = Number(b);

    if(operator === '+') return num1 + num2;
    if(operator === '-') return num1 - num2;
    if(operator === '*') return num1 * num2;
    if(operator === '/') return num1 / num2;

    return null;
}