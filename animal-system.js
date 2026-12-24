const animals = [
  {
    name: "Lion",
    type: "Mammal",
    habitat: "Savanna",
  },
  {
    name: "Penguin",
    type: "Bird",
    habitat: "Coastal regions",
  },
  {
    name: "Sea Turtle",
    type: "Reptile",
    habitat: "Ocean",
  },
  {
    name: "Butterfly",
    type: "Insect",
    habitat: "Meadows",
  },
];

function getAnimals() {
  return animals.map((animal) => ({ ...animal }));
}

function findAnimal(name) {
  if (typeof name !== "string") {
    return undefined;
  }

  const normalizedName = name.trim().toLowerCase();
  const animal = animals.find(
    (candidate) => candidate.name.toLowerCase() === normalizedName,
  );

  return animal ? { ...animal } : undefined;
}

function describeAnimal(name) {
  const animal = findAnimal(name);
  if (!animal) {
    return "Unknown animal";
  }

  const type = animal.type.toLowerCase();
  const article = /^[aeiou]/.test(type) ? "an" : "a";
  return `${animal.name} is ${article} ${type} that lives in ${animal.habitat.toLowerCase()}.`;
}

if (require.main === module) {
  for (const animal of getAnimals()) {
    console.log(describeAnimal(animal.name));
  }
}

module.exports = { getAnimals, findAnimal, describeAnimal };
