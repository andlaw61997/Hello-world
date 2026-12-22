const test = require("node:test");
const assert = require("node:assert/strict");

const { hello } = require("./index");

test("greets the world by default", () => {
  assert.equal(hello(), "Hello world!");
});

test("greets a provided name", () => {
  assert.equal(hello("GitHub"), "Hello GitHub!");
});
