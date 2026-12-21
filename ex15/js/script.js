const expressionDisplay = document.getElementById("expression-display");
const resultDisplay = document.getElementById("result-display");
const keypad = document.getElementById("keypad");

let currentExpression = "";
let justEvaluated = false;

const OPERATORS = new Set(["+", "-", "*", "/", "%"]);
const PRECEDENCE = {
  "+": 1,
  "-": 1,
  "*": 2,
  "/": 2,
  "%": 2,
};

function normalizeForCalc(expr) {
  return expr
    .replaceAll("×", "*")
    .replaceAll("÷", "/")
    .replaceAll("−", "-")
    .replace(/\s+/g, "");
}

function tokenize(expr) {
  const tokens = [];
  let i = 0;

  while (i < expr.length) {
    const ch = expr[i];

    if (/\d|\./.test(ch)) {
      let numStr = "";
      let dotCount = 0;

      while (i < expr.length && /\d|\./.test(expr[i])) {
        if (expr[i] === ".") {
          dotCount += 1;
          if (dotCount > 1) {
            throw new Error("Invalid number");
          }
        }
        numStr += expr[i];
        i += 1;
      }

      if (numStr === ".") {
        throw new Error("Invalid number");
      }

      tokens.push({ type: "number", value: parseFloat(numStr) });
      continue;
    }

    if (ch === "(" || ch === ")") {
      tokens.push({ type: "paren", value: ch });
      i += 1;
      continue;
    }

    if (OPERATORS.has(ch)) {
      const prev = tokens[tokens.length - 1];
      const isUnaryMinus =
        ch === "-" && (!prev || prev.type === "operator" || prev.value === "(");

      if (isUnaryMinus) {
        tokens.push({ type: "number", value: 0 });
      }

      tokens.push({ type: "operator", value: ch });
      i += 1;
      continue;
    }

    throw new Error("Invalid character");
  }

  return tokens;
}
