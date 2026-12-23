const test = require("node:test");
const assert = require("node:assert/strict");

const { getHint } = require("./guessing-game");

test("says a guess is too low", () => {
  assert.equal(getHint(10, 25), "too low");
});

test("says a guess is too high", () => {
  assert.equal(getHint(50, 25), "too high");
});

test("says when the guess is correct", () => {
  assert.equal(getHint(25, 25), "correct");
});
