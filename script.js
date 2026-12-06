const display = document.getElementById("display");
const history = document.getElementById("history");

let memory = 0;

function append(value) {
    if (display.value === "0" || display.value === "Error") display.value = value;
    else display.value += value;
}

function appendFunction(fn) {
    append(fn);
}

function appendConstant(name) {
    if (name === "PI") append(Math.PI.toString());
    if (name === "E") append(Math.E.toString());
}

function clearDisplay() {
    display.value = "0";
    history.textContent = "";
}

function backspace() {
    if (display.value.length <= 1) display.value = "0";
    else display.value = display.value.slice(0, -1);
}

function square() {
    display.value = `(${display.value})^2`;
}

function cube() {
    display.value = `(${display.value})^3`;
}

function power() {
    append("^");
}

function factorialButton() {
    append("!");
}

function memoryClear() {
    memory = 0;
}

function memoryRecall() {
    append(memory.toString());
}

function memoryAdd() {
    let n = Number(display.value);
    if (!isNaN(n)) memory += n;
}

function memorySubtract() {
    let n = Number(display.value);
    if (!isNaN(n)) memory -= n;
}

function factorial(n) {
    n = Math.floor(n);
    if (n < 0) return NaN;
    let r = 1;
    for (let i = 2; i <= n; i++) r *= i;
    return r;
}

function sin(x) { return Math.sin(x * Math.PI / 180); }
function cos(x) { return Math.cos(x * Math.PI / 180); }
function tan(x) { return Math.tan(x * Math.PI / 180); }
function asin(x) { return Math.asin(x) * 180 / Math.PI; }
function acos(x) { return Math.acos(x) * 180 / Math.PI; }
function atan(x) { return Math.atan(x) * 180 / Math.PI; }

function convertExpression(exp) {
    exp = exp.replace(/\^/g, "**");
    exp = exp.replace(/10\*\*/g, "10**");
    exp = exp.replace(/(\d+)!/g, (_, n) => factorial(Number(n)));

    exp = exp.replace(/sqrt\(/g, "Math.sqrt(");
    exp = exp.replace(/cbrt\(/g, "Math.cbrt(");
    exp = exp.replace(/sinh\(/g, "Math.sinh(");
    exp = exp.replace(/cosh\(/g, "Math.cosh(");
    exp = exp.replace(/tanh\(/g, "Math.tanh(");

    exp = exp.replace(/asin\(/g, "asin(");
    exp = exp.replace(/acos\(/g, "acos(");
    exp = exp.replace(/atan\(/g, "atan(");
    exp = exp.replace(/sin\(/g, "sin(");
    exp = exp.replace(/cos\(/g, "cos(");
    exp = exp.replace(/tan\(/g, "tan(");

    exp = exp.replace(/log\(/g, "Math.log10(");
    exp = exp.replace(/ln\(/g, "Math.log(");
    exp = exp.replace(/abs\(/g, "Math.abs(");
    exp = exp.replace(/exp\(/g, "Math.exp(");

    return exp;
}

function toFraction(value) {
    const tolerance = 1e-10;
    const maxDenominator = 1000;

    if (!Number.isFinite(value)) return "Error";
    if (Number.isInteger(value)) return value.toString();

    let sign = value < 0 ? -1 : 1;
    value = Math.abs(value);

    let bestNum = 1;
    let bestDen = 1;
    let bestError = Math.abs(value - bestNum / bestDen);

    for (let den = 1; den <= maxDenominator; den++) {
        const num = Math.round(value * den);
        const error = Math.abs(value - num / den);
        if (error < bestError) {
            bestError = error;
            bestNum = num;
            bestDen = den;
        }
        if (bestError < tolerance) break;
    }

    bestNum *= sign;
    if (bestError < tolerance) return `${bestNum}/${bestDen}`;
    return String(sign * value);
}

function calculate() {
    try {
        history.textContent = display.value;
        let exp = convertExpression(display.value);
        let result = Function('"use strict";return (' + exp + ')')();

        if (result === undefined || Number.isNaN(result)) throw new Error();

        display.value = toFraction(result);
    } catch {
        display.value = "Error";
    }
}

document.addEventListener("keydown", e => {
    const key = e.key;

    if ("0123456789+-*/().".includes(key)) append(key);

    if (key === "Enter") {
        e.preventDefault();
        calculate();
    }

    if (key === "Backspace") {
        e.preventDefault();
        backspace();
    }

    if (key === "Escape") {
        clearDisplay();
    }
});