"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

const CalculatorButton = ({
  onClick,
  children,
  variant = "secondary",
  className = "",
}: {
  onClick: () => void;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "destructive" | "outline" | "ghost" | "link" | null | undefined;
  className?: string;
}) => (
  <Button
    variant={variant}
    className={`h-16 w-full rounded-full text-3xl font-medium transition-transform active:scale-95 ease-in-out ${className}`}
    onClick={onClick}
  >
    {children}
  </Button>
);

export default function Home() {
  const [displayValue, setDisplayValue] = useState("0");
  const [firstOperand, setFirstOperand] = useState<number | null>(null);
  const [operator, setOperator] = useState<string | null>(null);
  const [waitingForSecondOperand, setWaitingForSecondOperand] = useState(false);

  const calculate = (
    operand1: number,
    operand2: number,
    op: string
  ): number => {
    switch (op) {
      case "+":
        return operand1 + operand2;
      case "-":
        return operand1 - operand2;
      case "*":
        return operand1 * operand2;
      case "/":
        return operand1 / operand2;
      default:
        return operand2;
    }
  };

  const inputDigit = (digit: string) => {
    if (waitingForSecondOperand) {
      setDisplayValue(digit);
      setWaitingForSecondOperand(false);
    } else {
      setDisplayValue(displayValue === "0" ? digit : displayValue + digit);
    }
  };

  const inputDecimal = () => {
    if (waitingForSecondOperand) {
      setDisplayValue("0.");
      setWaitingForSecondOperand(false);
      return;
    }
    if (!displayValue.includes(".")) {
      setDisplayValue(displayValue + ".");
    }
  };

  const clearAll = () => {
    setDisplayValue("0");
    setFirstOperand(null);
    setOperator(null);
    setWaitingForSecondOperand(false);
  };

  const toggleSign = () => {
    setDisplayValue((prev) =>
      prev.startsWith("-") ? prev.substring(1) : `-${prev}`
    );
  };

  const inputPercent = () => {
    const currentValue = parseFloat(displayValue);
    setDisplayValue(String(currentValue / 100));
  };

  const performOperation = (nextOperator: string) => {
    const inputValue = parseFloat(displayValue);

    if (operator && firstOperand !== null && !waitingForSecondOperand) {
      const result = calculate(firstOperand, inputValue, operator);
      const resultString = String(parseFloat(result.toPrecision(15)));
      setDisplayValue(resultString);
      setFirstOperand(result);
    } else {
      setFirstOperand(inputValue);
    }

    setWaitingForSecondOperand(true);
    setOperator(nextOperator);
  };

  const handleEquals = () => {
    if (!operator || firstOperand === null) {
      return;
    }

    const inputValue = parseFloat(displayValue);
    const result = calculate(firstOperand, inputValue, operator);
    const resultString = String(parseFloat(result.toPrecision(15)));

    setDisplayValue(resultString);
    setFirstOperand(null);
    setOperator(null);
    setWaitingForSecondOperand(true);
  };
  
  const getResponsiveFontSize = () => {
    const len = displayValue.length;
    if (len > 15) return 'text-2xl';
    if (len > 11) return 'text-3xl';
    if (len > 8) return 'text-4xl';
    if (len > 6) return 'text-5xl';
    return 'text-6xl';
  }

  return (
    <main className="flex h-screen flex-col items-center justify-center bg-background p-0">
      <div className="w-full max-w-sm rounded-none md:rounded-3xl bg-card shadow-2xl space-y-4 p-0 md:p-4 h-full md:h-auto md:max-h-[95vh] flex flex-col justify-end">
        <div className="h-28 flex items-end justify-end rounded-lg p-4 overflow-hidden">
          <p className={`font-light text-primary break-all text-right ${getResponsiveFontSize()}`}>
            {displayValue}
          </p>
        </div>
        <div className="grid grid-cols-4 gap-3 p-4">
          <CalculatorButton variant="destructive" onClick={clearAll}>AC</CalculatorButton>
          <CalculatorButton variant="destructive" onClick={toggleSign}>+/-</CalculatorButton>
          <CalculatorButton variant="destructive" onClick={inputPercent}>%</CalculatorButton>
          <CalculatorButton variant="primary" onClick={() => performOperation("/")}>÷</CalculatorButton>

          <CalculatorButton onClick={() => inputDigit("7")}>7</CalculatorButton>
          <CalculatorButton onClick={() => inputDigit("8")}>8</CalculatorButton>
          <CalculatorButton onClick={() => inputDigit("9")}>9</CalculatorButton>
          <CalculatorButton variant="primary" onClick={() => performOperation("*")}>×</CalculatorButton>

          <CalculatorButton onClick={() => inputDigit("4")}>4</CalculatorButton>
          <CalculatorButton onClick={() => inputDigit("5")}>5</CalculatorButton>
          <CalculatorButton onClick={() => inputDigit("6")}>6</CalculatorButton>
          <CalculatorButton variant="primary" onClick={() => performOperation("-")}>-</CalculatorButton>

          <CalculatorButton onClick={() => inputDigit("1")}>1</CalculatorButton>
          <CalculatorButton onClick={() => inputDigit("2")}>2</CalculatorButton>
          <CalculatorButton onClick={() => inputDigit("3")}>3</CalculatorButton>
          <CalculatorButton variant="primary" onClick={() => performOperation("+")}>+</CalculatorButton>

          <CalculatorButton className="col-span-2" onClick={() => inputDigit("0")}>0</CalculatorButton>
          <CalculatorButton onClick={inputDecimal}>.</CalculatorButton>
          <CalculatorButton variant="primary" onClick={handleEquals}>=</CalculatorButton>
        </div>
      </div>
    </main>
  );
}
