let input = document.getElementById('inputBox');
let buttons = document.querySelectorAll('button');

let string = "";
let arr = Array.from(buttons);

/* =========================
   BUTTON CLICK SUPPORT
========================= */
arr.forEach(button => {
    button.addEventListener('click', (e) => {
        handleInput(e.target.innerHTML);
    });
});

/* =========================
   KEYBOARD SUPPORT
========================= */
document.addEventListener('keydown', (e) => {
    const key = e.key;

    if (
        (key >= '0' && key <= '9') ||
        key === '+' || key === '-' ||
        key === '*' || key === '/' ||
        key === '%' || key === '.'
    ) {
        string += key;
        input.value = string;
    }

    else if (key === 'Enter') {
        calculate();
    }

    else if (key === 'Backspace') {
        string = string.substring(0, string.length - 1);
        input.value = string;
    }

    else if (key === 'Escape') {
        clearAll();
    }
});

/* =========================
   FUNCTIONS
========================= */
function handleInput(value) {
    if (value === '=') {
        calculate();
    } 
    else if (value === 'AC') {
        clearAll();
    } 
    else if (value === 'DEL') {
        string = string.substring(0, string.length - 1);
        input.value = string;
    } 
    else {
        string += value;
        input.value = string;
    }
}

function calculate() {
    try {
        string = eval(string);
        input.value = string;
    } catch {
        input.value = "Error";
        string = "";
    }
}

function clearAll() {
    string = "";
    input.value = "";
}
