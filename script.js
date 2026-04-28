const btn7 = document.getElementById('btn7');
const btn8 = document.getElementById('btn8');
const btn9 = document.getElementById('btn9');
const btnDivide = document.getElementById('btnDivide');
const btn4 = document.getElementById('btn4');
const btn5 = document.getElementById('btn5');
const btn6 = document.getElementById('btn6');
const btnMultiply = document.getElementById('btnMultiply');
const btn1 = document.getElementById('btn1');
const btn2 = document.getElementById('btn2');
const btn3 = document.getElementById('btn3');
const btnSubtract = document.getElementById('btnSubtract');
const btn0 = document.getElementById('btn0');
const btnDecimal = document.getElementById('btnDecimal');
const btnEquals = document.getElementById('btnEquals');
const btnAdd = document.getElementById('btnAdd');

const display = document.getElementById('Display');

document.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent;

        if (value === '=') {
            calculate();
        } else if (value === 'C') {
            display.value = '';
        } else {
            display.value += value;
        }
    });
});

function calculate() {
    const display = document.getElementById('Display');

    try {
        let expression = display.value
            .replace(/×/g, '*')
            .replace(/÷/g, '/');

        display.value = eval(expression);
    } catch {
        display.value = 'Error';
    }
}
