import React, { useState } from "react";
import "./XCalculatorStyles.css";

const evaluateExpression = (expr) => {
  if (expr === "") {
    return "Error";
  }
  const tokens = expr.match(/\d+(?:\.\d+)?|[+\-*/]/g);

  let stack = [Number(tokens[0])];

  for (let i = 1; i < tokens.length; i += 2) {
    let operator = tokens[i];
    let number = Number(tokens[i + 1]);

    if (operator === "*" || operator === "/") {
      let prev = stack.pop();
      let result = operator === "*" ? prev * number : prev / number;
      stack.push(result);
    } else {
      stack.push(operator);
      stack.push(number);
    }
  }

  let result = stack[0];
  for (let i = 1; i < tokens.length; i += 2) {
    let operator = stack[i];
    let number = Number(stack[i + 1]);

    if (operator === "+") {
      result += number;
    } else if (operator === "-") {
      result -= number;
    }
  }
  return result;
};

const XCalculator = () => {
  const [button, setButton] = useState("");
  const [display, setDisplay] = useState("");

  const handleButton = (e) => {
    setButton((prev) => prev + e.target.value);
  };

  const handleClear = () => {
    setButton("");
    setDisplay("");
  };
  const handleSum = () => {
    setDisplay(String(evaluateExpression(button)));
  };

  return (
    <div className="Container">
      <h1>React Calculator</h1>
      <div>
        <label>
          <input type="text" value={button} readOnly />
        </label>
        <div> {display !== "" ? <p className="display">{display}</p> : ""}</div>
      </div>
      <div className="buttonList">
        <button value="7" onClick={handleButton}>
          7
        </button>
        <button value="8" onClick={handleButton}>
          8
        </button>
        <button value="9" onClick={handleButton}>
          9
        </button>
        <button value="+" onClick={handleButton}>
          +
        </button>
        <button value="4" onClick={handleButton}>
          4
        </button>
        <button value="5" onClick={handleButton}>
          5
        </button>
        <button value="6" onClick={handleButton}>
          6
        </button>
        <button value="-" onClick={handleButton}>
          -
        </button>
        <button value="1" onClick={handleButton}>
          1
        </button>
        <button value="2" onClick={handleButton}>
          2
        </button>
        <button value="3" onClick={handleButton}>
          3
        </button>
        <button value="*" onClick={handleButton}>
          *
        </button>
        <button value="C" onClick={handleClear}>
          C
        </button>
        <button value="0" onClick={handleButton}>
          0
        </button>
        <button value="=" onClick={handleSum}>
          =
        </button>
        <button value="/" onClick={handleButton}>
          /
        </button>
      </div>
    </div>
  );
};

export default XCalculator;
