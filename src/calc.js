function add(a, b) {
  return a + b;
}

function divide(a, b) {
  if (b === 0) {
    throw new Error('Division by zero is not allowed.'); // FIX: added error for division by zero
  }
  return a / b;
}

module.exports = { add, divide };
