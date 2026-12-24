const test = require("node:test");
const assert = require("node:assert/strict");

const {
  getAnimals,
  findAnimal,
  describeAnimal,
} = require("./animal-system");

test("lists known animals", () => {
  const animals = getAnimals();

  assert.equal(animals.length, 4);
  assert.equal(animals[0].name, "Lion");
});

test("returns copies of animal records", () => {
  const animals = getAnimals();
  animals[0].name = "Changed";

  assert.equal(findAnimal("Lion").name, "Lion");
});

test("finds an animal without regard to capitalization", () => {
  assert.deepEqual(findAnimal("  sea turtle "), {
    name: "Sea Turtle",
    type: "Reptile",
    habitat: "Ocean",
  });
});

test("handles unknown animals", () => {
  assert.equal(findAnimal("Dragon"), undefined);
  assert.equal(describeAnimal("Dragon"), "Unknown animal");
});

test("describes an animal", () => {
  assert.equal(
    describeAnimal("Penguin"),
    "Penguin is a bird that lives in coastal regions.",
  );
  assert.equal(
    describeAnimal("Sea Turtle"),
    "Sea Turtle is a reptile that lives in ocean.",
  );
});
