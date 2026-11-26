const currentDisplay = document.querySelector("#current");
const previousDisplay = document.querySelector("#previous");
const message = document.querySelector("#message");

let current = "0";
let previous = "";
let operator = null;
let shouldReset = false;

function render() {
  currentDisplay.textContent = current;
  previousDisplay.textContent = previous;
}

function enterNumber(number) {
  if (current === "Error" || shouldReset) {
    current = number;
    shouldReset = false;
  } else if (current === "0") {
    current = number;
  } else if (current.length < 14) {
    current += number;
  }
  message.textContent = "Use your keyboard or tap the buttons.";
  render();
}

function addDecimal() {
  if (current === "Error" || shouldReset) {
    current = "0";
    shouldReset = false;
  }
  if (!current.includes(".")) current += ".";
  render();
}

function calculate(a, op, b) {
  const x = Number(a);
  const y = Number(b);
  if (op === "+") return x + y;
  if (op === "−") return x - y;
  if (op === "×") return x * y;
  if (op === "÷") return y === 0 ? null : x / y;
  return y;
}

function formatResult(value) {
  if (!Number.isFinite(value)) return "Error";
  return String(Number(value.toPrecision(11)));
}

function chooseOperator(nextOperator) {
  if (current === "Error") return;
  if (operator && !shouldReset) {
    const result = calculate(previous, operator, current);
    if (result === null) return showError("Cannot divide by zero.");
    current = formatResult(result);
  }
  previous = current;
  operator = nextOperator;
  shouldReset = true;
  render();
}

function equals() {
  if (!operator || current === "Error") return;
  const expression = `${previous} ${operator} ${current}`;
  const result = calculate(previous, operator, current);
  if (result === null) return showError("Cannot divide by zero.");
  current = formatResult(result);
  previous = `${expression} =`;
  operator = null;
  shouldReset = true;
  render();
}

function showError(text) {
  current = "Error";
  previous = "";
  operator = null;
  shouldReset = true;
  message.textContent = text;
  render();
}

function clearAll() {
  current = "0"; previous = ""; operator = null; shouldReset = false;
  message.textContent = "Cleared. Ready for a new calculation.";
  render();
}

function deleteLast() {
  if (current === "Error" || shouldReset) return clearAll();
  current = current.length > 1 ? current.slice(0, -1) : "0";
  if (current === "-") current = "0";
  render();
}

function toggleSign() {
  if (current === "0" || current === "Error") return;
  current = current.startsWith("-") ? current.slice(1) : `-${current}`;
  render();
}

document.querySelector(".keys").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.dataset.number !== undefined) enterNumber(button.dataset.number);
  if (button.dataset.operator) chooseOperator(button.dataset.operator);
  switch (button.dataset.action) {
    case "clear": clearAll(); break;
    case "delete": deleteLast(); break;
    case "decimal": addDecimal(); break;
    case "sign": toggleSign(); break;
    case "equals": equals(); break;
  }
});

document.addEventListener("keydown", (event) => {
  if (/^[0-9]$/.test(event.key)) enterNumber(event.key);
  else if (event.key === ".") addDecimal();
  else if (event.key === "+") chooseOperator("+");
  else if (event.key === "-") chooseOperator("−");
  else if (event.key === "*") chooseOperator("×");
  else if (event.key === "/") { event.preventDefault(); chooseOperator("÷"); }
  else if (event.key === "Enter" || event.key === "=") equals();
  else if (event.key === "Backspace") deleteLast();
  else if (event.key === "Escape") clearAll();
});

render();
