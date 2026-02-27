#!/usr/bin/env node
// calculator.js - Node.js CLI Calculator
// Supports: addition (+), subtraction (-), multiplication (*), division (/)

const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function calculate(a, op, b) {
  a = parseFloat(a);
  b = parseFloat(b);
  switch (op) {
    case '+': return a + b;
    case '-': return a - b;
    case '*': return a * b;
    case '/': return b !== 0 ? a / b : 'Error: Division by zero';
    default: return 'Error: Unsupported operation';
  }
}

module.exports = { calculate };

if (require.main === module) {
  rl.question('Enter calculation (e.g. 2 + 3): ', (input) => {
    const match = input.match(/\s*(\d+(?:\.\d+)?)\s*([+\-*/])\s*(\d+(?:\.\d+)?)\s*/);
    if (!match) {
      console.log('Invalid input. Format: number operator number');
    } else {
      const [, a, op, b] = match;
      const result = calculate(a, op, b);
      console.log(`Result: ${result}`);
    }
    rl.close();
  });
}
