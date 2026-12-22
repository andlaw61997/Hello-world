const readline = require("node:readline");
const { stdin, stdout } = require("node:process");

function getHint(guess, secretNumber) {
  if (guess < secretNumber) {
    return "too low";
  }
  if (guess > secretNumber) {
    return "too high";
  }
  return "correct";
}

async function play() {
  const input = readline.createInterface({ input: stdin, output: stdout });
  const secretNumber = Math.floor(Math.random() * 100) + 1;
  let attempts = 0;

  try {
    stdout.write("Guess a number from 1 to 100: ");
    for await (const answer of input) {
      const guess = Number(answer);

      if (!Number.isInteger(guess) || guess < 1 || guess > 100) {
        console.log("Enter a whole number from 1 to 100.");
        stdout.write("Guess a number from 1 to 100: ");
        continue;
      }

      attempts += 1;
      const hint = getHint(guess, secretNumber);

      if (hint === "correct") {
        console.log(`Correct! You got it in ${attempts} ${attempts === 1 ? "guess" : "guesses"}.`);
        break;
      }

      console.log(`Too ${hint === "too low" ? "low" : "high"}. Try again.`);
      stdout.write("Guess a number from 1 to 100: ");
    }
  } finally {
    input.close();
  }
}

if (require.main === module) {
  play().catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}

module.exports = { getHint, play };
