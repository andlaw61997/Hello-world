# Hello-world

A world full of beautiful things, with a small Node.js Hello world app,
a number guessing game, and an animal system.

## Run

```sh
npm start
```

## Play the number guessing game

Run the game and guess the randomly chosen number from 1 to 100:

```sh
npm run play
```

## Explore the animal system

Run the built-in animal catalog:

```sh
npm run animals
```

The catalog is also available from `animal-system.js`:

```js
const { getAnimals, findAnimal, describeAnimal } = require("./animal-system");
```

## Test

```sh
npm test
```

## Development

`index.js` exports a `hello` function and prints a greeting when run directly.
`guessing-game.js` runs the interactive game and exports `getHint` for checking guesses.
