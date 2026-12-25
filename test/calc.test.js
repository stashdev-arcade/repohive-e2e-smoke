const assert = require("node:assert/strict");
const { add, divide } = require("../src/calc");

assert.equal(add(2, 3), 5);
assert.equal(divide(6, 3), 2);
assert.throws(() => divide(1, 0), /zero/i, "divide by zero should throw");
console.log("all tests passed");
