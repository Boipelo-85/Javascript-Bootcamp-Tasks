
// 1. Use if/else statements to check the temperature and print a message.
const temperature = 18;

if (temperature < 0) {
  console.log("It's freezing!");
} else if (temperature >= 0 && temperature <= 15) {
  console.log("It's cold.");
} else if (temperature >= 16 && temperature <= 25) {
  console.log("It's mild.");
} else {
  console.log("It's warm.");
}



const tempCategory =
  temperature < 0 ? 'freezing' :
  temperature <= 15 ? 'cold' :
  temperature <= 25 ? 'mild' :
  'warm';

switch (tempCategory) {
  case 'freezing':
    console.log("It's freezing!");
    break;
  case 'cold':
    console.log("It's cold.");
    break;
  case 'mild':
    console.log("It's mild.");
    break;
  case 'warm':
    console.log("It's warm.");
    break;
  default:
    console.log('Unknown temperature category.');
}

// Exercise 7: Divisibility Check

const numberToCheck = 18;

if (numberToCheck % 2 === 0 && numberToCheck % 3 === 0) {
  console.log('Divisible by both.');
} else if (numberToCheck % 2 === 0) {
  console.log('Divisible by 2.');
} else if (numberToCheck % 3 === 0) {
  console.log('Divisible by 3.');
} else {
  console.log('Not divisible by 2 or 3.');
}

const divisibleBy2 = numberToCheck % 2 === 0;
const divisibleBy3 = numberToCheck % 3 === 0;

switch (true) {
  case divisibleBy2 && divisibleBy3:
    console.log('Divisible by both.');
    break;
  case divisibleBy2:
    console.log('Divisible by 2.');
    break;
  case divisibleBy3:
    console.log('Divisible by 3.');
    break;
  default:
    console.log('Not divisible by 2 or 3.');
}

// Exercise 8: For loops


for (let i = 1; i <= 10; i += 1) {
  console.log(i);
}


for (let i = 2; i <= 20; i += 2) {
  console.log(i);
}

let total = 0;
for (let i = 1; i <= 100; i += 1) {
  total += i;
}
console.log('Sum of numbers 1 to 100:', total);

const numbers = [1, 2, 3, 4, 5];
for (let i = 0; i < numbers.length; i += 1) {
  console.log(numbers[i]);
}

const values = [3, 7, 2, 5, 10, 6];
let largest = values[0];
for (let i = 1; i < values.length; i += 1) {
  if (values[i] > largest) {
    largest = values[i];
  }
}
console.log('Largest number:', largest);

// Exercise 9: While loops

let i = 1;
while (i <= 10) {
  console.log(i);
  i += 1;
}

i = 2;
while (i <= 20) {
  console.log(i);
  i += 2;
}

let sumWhile = 0;
i = 1;
while (i <= 100) {
  sumWhile += i;
  i += 1;
}
console.log('Sum of numbers 1 to 100 (while):', sumWhile);

i = 5;
while (i < 50) {
  console.log(i);
  i += 5;
}

// Exercise 10: Do While loops

i = 1;
do {
  console.log(i);
  i += 1;
} while (i <= 10);

let doWhileSum = 0;
i = 1;
do {
  doWhileSum += i;
  i += 1;
} while (i <= 100);
console.log('Sum of numbers 1 to 100 (do/while):', doWhileSum);

let userNumber;
do {
  userNumber = parseInt(prompt('Enter a number greater than 10:'), 10);
} while (Number.isNaN(userNumber) || userNumber <= 10);
console.log('User entered:', userNumber);

const secretNumber = 7;
let guess;
do {
  guess = parseInt(prompt('Guess a number between 1 and 10:'), 10);
} while (guess !== secretNumber);
console.log('Correct! The secret number is', secretNumber);
