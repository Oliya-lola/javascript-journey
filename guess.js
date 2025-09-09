 // Import readline to get user input in the console
const readline = require("readline");

// Create an interface for input/output
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Generate a random number between 1 and 10
const secretNumber = Math.floor(Math.random() * 10) + 1;

console.log("🎲 Guess a number between 1 and 10!");

// Ask the user for input
rl.question("Your guess: ", (answer) => {
  // Convert input (string) to number
  const guess = parseInt(answer);

  if (guess === secretNumber) {
    console.log("✅ Correct! You guessed it!");
  } else {
    console.log(`❌ Wrong! The number was ${secretNumber}`);
  }

  // Close input
  rl.close();
});
