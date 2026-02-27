// calculator.tests.js - Unit tests for calculator.js
// Uses Jest for testing

const { calculate } = require('../calculator');

describe('Calculator basic operations', () => {
  test('addition: 2 + 3 = 5', () => {
    expect(calculate(2, '+', 3)).toBe(5);
  });

  test('subtraction: 10 - 4 = 6', () => {
    expect(calculate(10, '-', 4)).toBe(6);
  });

  test('multiplication: 45 * 2 = 90', () => {
    expect(calculate(45, '*', 2)).toBe(90);
  });

  test('division: 20 / 5 = 4', () => {
    expect(calculate(20, '/', 5)).toBe(4);
  });
});

describe('Calculator edge cases', () => {
  test('division by zero returns error', () => {
    expect(calculate(10, '/', 0)).toBe('Error: Division by zero');
  });

  test('unsupported operation returns error', () => {
    expect(calculate(10, '^', 2)).toBe('Error: Unsupported operation');
  });

  test('string input is parsed correctly', () => {
    expect(calculate('2', '+', '3')).toBe(5);
    expect(calculate('10', '-', '4')).toBe(6);
    expect(calculate('45', '*', '2')).toBe(90);
    expect(calculate('20', '/', '5')).toBe(4);
  });
});
