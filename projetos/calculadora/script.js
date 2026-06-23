(function () {
  "use strict";

  const previousDisplay = document.querySelector("[data-previous]");
  const currentDisplay = document.querySelector("[data-current]");

  let current = "0";
  let previous = "";
  let operation = null;
  let shouldReset = false;

  const normalize = (value) => String(value).replace(",", ".");
  const format = (value) => String(value).replace(".", ",");

  function updateDisplay() {
    currentDisplay.textContent = current;
    previousDisplay.textContent = operation ? `${previous} ${operation}` : "\u00a0";
  }

  function inputNumber(number) {
    if (current === "Erro" || shouldReset) {
      current = number === "," ? "0," : number;
      shouldReset = false;
    } else if (number === "," && current.includes(",")) {
      return;
    } else if (current === "0" && number !== ",") {
      current = number;
    } else if (current.length < 12) {
      current += number;
    }
    updateDisplay();
  }

  function chooseOperation(nextOperation) {
    if (current === "Erro") return;
    if (operation && !shouldReset) calculate();
    previous = current;
    operation = nextOperation;
    shouldReset = true;
    updateDisplay();
  }

  function calculate() {
    if (!operation || previous === "" || current === "Erro") return;
    const a = Number(normalize(previous));
    const b = Number(normalize(current));
    let result;

    switch (operation) {
      case "+": result = a + b; break;
      case "−": result = a - b; break;
      case "×": result = a * b; break;
      case "÷": result = b === 0 ? NaN : a / b; break;
      default: return;
    }

    const expression = `${previous} ${operation} ${current} =`;
    current = Number.isFinite(result)
      ? format(Number(result.toPrecision(10)).toString())
      : "Erro";
    previous = expression;
    operation = null;
    shouldReset = true;
    previousDisplay.textContent = expression;
    currentDisplay.textContent = current;
  }

  function clear() {
    current = "0";
    previous = "";
    operation = null;
    shouldReset = false;
    updateDisplay();
  }

  function deleteLast() {
    if (shouldReset || current === "Erro") return clear();
    current = current.length > 1 ? current.slice(0, -1) : "0";
    updateDisplay();
  }

  function percent() {
    if (current === "Erro") return;
    current = format((Number(normalize(current)) / 100).toString());
    updateDisplay();
  }

  document.querySelectorAll("[data-number]").forEach((button) => {
    button.addEventListener("click", () => inputNumber(button.dataset.number));
  });

  document.querySelectorAll("[data-operation]").forEach((button) => {
    button.addEventListener("click", () => chooseOperation(button.dataset.operation));
  });

  document.querySelector('[data-action="equals"]').addEventListener("click", calculate);
  document.querySelector('[data-action="clear"]').addEventListener("click", clear);
  document.querySelector('[data-action="delete"]').addEventListener("click", deleteLast);
  document.querySelector('[data-action="percent"]').addEventListener("click", percent);

  document.addEventListener("keydown", (event) => {
    if (/^\d$/.test(event.key)) inputNumber(event.key);
    else if (event.key === "." || event.key === ",") inputNumber(",");
    else if (event.key === "+") chooseOperation("+");
    else if (event.key === "-") chooseOperation("−");
    else if (event.key === "*") chooseOperation("×");
    else if (event.key === "/") {
      event.preventDefault();
      chooseOperation("÷");
    } else if (event.key === "Enter" || event.key === "=") calculate();
    else if (event.key === "Backspace") deleteLast();
    else if (event.key === "Escape") clear();
    else if (event.key === "%") percent();
  });

  updateDisplay();
})();
