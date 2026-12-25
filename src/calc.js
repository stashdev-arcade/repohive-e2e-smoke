function add(a, b) {
  return a + b;
}

function divide(a, b) {
  // BUG: no check for division by zero
  return a / b;
}

module.exports = { add, divide };
