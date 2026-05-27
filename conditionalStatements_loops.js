// Exercise 1 - Temperature check (if/else)
let temperature = 20;

if (temperature < 0) {
    console.log("It's freezing!");
} else if (temperature >= 0 && temperature <= 15) {
    console.log("It's cold.");
} else if (temperature >= 16 && temperature <= 25) {
    console.log("It's mild.");
} else {
    console.log("It's warm.");
}

// Exercise 1 - Temperature check (switch)
let tempRange;
if (temperature < 0) tempRange = "freezing";
else if (temperature <= 15) tempRange = "cold";
else if (temperature <= 25) tempRange = "mild";
else tempRange = "warm";

switch (tempRange) {
    case "freezing":
        console.log("It's freezing!");
        break;
    case "cold":
        console.log("It's cold.");
        break;
    case "mild":
        console.log("It's mild.");
        break;
    case "warm":
        console.log("It's warm.");
        break;
}

// Exercise 2 - Divisibility check (if/else)
let number = 6;

if (number % 2 === 0 && number % 3 === 0) {
    console.log("Divisible by both.");
} else if (number % 2 === 0) {
    console.log("Divisible by 2.");
} else if (number % 3 === 0) {
    console.log("Divisible by 3.");
} else {
    console.log("Not divisible by 2 or 3.");
}

// Exercise 2 - Divisibility check (switch)
switch (true) {
    case (number % 2 === 0 && number % 3 === 0):
        console.log("Divisible by both.");
        break;
    case (number % 2 === 0):
        console.log("Divisible by 2.");
        break;
    case (number % 3 === 0):
        console.log("Divisible by 3.");
        break;
    default:
        console.log("Not divisible by 2 or 3.");
}

// Exercise 3 - For loops

// 1. Print 1 to 10
for (let i = 1; i <= 10; i++) {
    console.log(i);
}

// 2. Even numbers between 1 and 20
for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) console.log(i);
}

// 3. Sum 1 to 100
let total = 0;
for (let i = 1; i <= 100; i++) {
    total += i;
}
console.log(total);

// 4. Print array elements
const numbers = [1, 2, 3, 4, 5];
for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}

// 5. Find largest number
const nums = [3, 7, 2, 5, 10, 6];
let largest = nums[0];
for (let i = 1; i < nums.length; i++) {
    if (nums[i] > largest) {
        largest = nums[i];
    }
}
console.log(largest);

// Exercise 4 - While loops

// 1. Print 1 to 10
let i = 1;
while (i <= 10) {
    console.log(i);
    i++;
}

// 2. Even numbers between 1 and 20
let j = 1;
while (j <= 20) {
    if (j % 2 === 0) console.log(j);
    j++;
}

// 3. Sum 1 to 100
let sum = 0;
let k = 1;
while (k <= 100) {
    sum += k;
    k++;
}
console.log(sum);

// 4. Multiples of 5 less than 50
let m = 5;
while (m < 50) {
    console.log(m);
    m += 5;
}

// Exercise 5 - Do While loops

// 1. Print 1 to 10
let n = 1;
do {
    console.log(n);
    n++;
} while (n <= 10);

// 2. Sum 1 to 100
let doSum = 0;
let count = 1;
do {
    doSum += count;
    count++;
} while (count <= 100);
console.log(doSum);

// 3. Prompt for number greater than 10
let userInput;
do {
    userInput = parseInt(prompt("Enter a number greater than 10:"));
} while (userInput <= 10);
console.log("Valid number entered: " + userInput);

// 4. Guessing game
const secret = Math.floor(Math.random() * 10) + 1;
let guess;
do {
    guess = parseInt(prompt("Guess a number between 1 and 10:"));
    if (guess !== secret) {
        console.log("Wrong, try again.");
    }
} while (guess !== secret);
console.log("Correct!");
