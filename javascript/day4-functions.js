/*
  ============================================================
  DAY 4 — FUNCTIONS: REUSABLE BUILDING BLOCKS (Revision File)
  Run in terminal:  node day4-functions.js
  ============================================================
  QUICK CHEAT SHEET:
  - function fn(param) { return val; }  -> function declaration
  - const fn = (a, b) => a + b;         -> short arrow function (auto return)
  - param = "default"                   -> backup value if omitted
  - return vs console.log               -> return sends value BACK; log only prints
  - Scope                               -> variables inside { } stay inside { }
*/

console.log("=== DAY 4: GROUP 1 — FUNCTION BASICS ===");

// Example 1 & 2: Define and call multiple times
function sayHi() {
  console.log("Hi there!");
}
sayHi();
sayHi();

// Example 3: Defining alone does NOT run it
function quiet() {
  console.log("You won't see me unless you call quiet()");
}

// Example 4: One parameter
function greet(name) {
  console.log(`Hello, ${name}!`);
}
greet("Happy");
greet("Alex");

// Example 5: Multiple parameters
function addAndShow(a, b) {
  console.log(a + b);
}
addAndShow(4, 6);
addAndShow(10, 25);


console.log("\n=== DAY 4: GROUP 2 — return vs console.log ===");

// Example 6: return sends value back so you can save it
function add(a, b) {
  return a + b;
}
const total = add(3, 5);
console.log("Saved total:", total);

// Example 7: Reuse returned value in more math
function double(n) {
  return n * 2;
}
console.log("double(4) + 10 =", double(4) + 10);

// Example 8: Trap — no return gives back undefined!
function badAdd(a, b) {
  console.log("Inside badAdd:", a + b);
}
const saved = badAdd(3, 5);
console.log("Saved from badAdd:", saved); // undefined

// Example 9: return stops the function immediately
function demo() {
  return "Done!";
  // console.log("I will never run");
}
console.log(demo());

// Example 10: Early return with if
function checkAge(age) {
  if (age < 18) {
    return "Minor";
  }
  return "Adult";
}
console.log(checkAge(15));
console.log(checkAge(22));


console.log("\n=== DAY 4: GROUP 3 — DEFAULT PARAMETERS ===");

// Example 11: Default name
function welcome(name = "Guest") {
  return `Welcome, ${name}`;
}
console.log(welcome());
console.log(welcome("Happy"));

// Example 12: Default tax rate
function applyTax(price, taxRate = 0.1) {
  return price + price * taxRate;
}
console.log(applyTax(100));       // 110
console.log(applyTax(100, 0.18)); // 118

// Example 13: Optional default at the end
function makeTag(text, label = "INFO") {
  return `[${label}] ${text}`;
}
console.log(makeTag("JS loaded"));
console.log(makeTag("JS loaded", "TIP"));


console.log("\n=== DAY 4: GROUP 4 — FUNCTION EXPRESSIONS & ARROW FUNCTIONS ===");

// Example 14: Function expression
const square = function (n) {
  return n * n;
};
console.log("square(5):", square(5));

// Example 15: Arrow function with { } (needs return)
const multiply = (a, b) => {
  return a * b;
};
console.log("multiply(3, 4):", multiply(3, 4));

// Example 16: One-line arrow function (automatic return)
const addShort = (a, b) => a + b;
console.log("addShort(4, 5):", addShort(4, 5));

// Example 17: One parameter (parentheses optional)
const cube = n => n * n * n;
console.log("cube(3):", cube(3));

// Example 18: Zero parameters (empty () required)
const getPi = () => 3.14;
console.log("getPi():", getPi());


console.log("\n=== DAY 4: GROUP 5 — SCOPE ===");

// Example 19: Global variable visible inside functions
const appName = "StudyApp";
function showApp() {
  console.log("App:", appName);
}
showApp();

// Example 20: Local variable stays inside function
function createSecret() {
  const secret = "1234";
  return secret;
}
console.log("Secret returned:", createSecret());
// console.log(secret); // ReferenceError if uncommented!

// Example 21: Block scope inside if
if (true) {
  const inside = "Only here";
  console.log(inside);
}
// console.log(inside); // ReferenceError if uncommented!

// Example 22: Shadowing (inner variable doesn't overwrite outer)
const score = 10;
function testScope() {
  const score = 99;
  console.log("Inside score:", score);
}
testScope();
console.log("Outside score:", score);


console.log("\n=== DAY 4: GROUP 6 — FUNCTIONS WORKING TOGETHER ===");

// Example 23: Calling a helper function inside another
const sq = n => n * n;
function sumOfSquares(a, b) {
  return sq(a) + sq(b);
}
console.log("sumOfSquares(3, 4):", sumOfSquares(3, 4)); // 25

// Example 24: Chaining small helper functions
const applyDiscount = (price, percent) => price - (price * percent) / 100;
const formatPrice = amount => `Rs. ${amount}`;
console.log(formatPrice(applyDiscount(1000, 10))); // Rs. 900

// Example 25: Loop inside a function
function sumUpTo(n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
}
console.log("sumUpTo(5):", sumUpTo(5));
console.log("sumUpTo(10):", sumUpTo(10));

// Example 26: Function returning a boolean
const isAdult = age => age >= 18;
console.log("isAdult(20):", isAdult(20));
console.log("isAdult(12):", isAdult(12));


console.log("\n=== DAY 4 TASK SOLUTIONS ===");

// Task 1: Greeting function
function greetUser(name, city) {
  return `Hi ${name} from ${city}!`;
}
console.log(greetUser("Happy", "Rohtak"));
console.log(greetUser("Sam", "Delhi"));

// Task 2: One-line arrow max function
const findMax = (a, b) => (a > b ? a : b);
console.log("findMax(12, 7):", findMax(12, 7));
console.log("findMax(3, 19):", findMax(3, 19));

// Task 3: Default power function
function power(num, exp = 2) {
  return num ** exp;
}
console.log("power(5):", power(5));       // 25
console.log("power(2, 3):", power(2, 3)); // 8

// Task 4: Count evens between 1 and limit
function countEvens(limit) {
  let count = 0;
  for (let i = 1; i <= limit; i++) {
    if (i % 2 === 0) {
      count++;
    }
  }
  return count;
}
console.log("countEvens(10):", countEvens(10)); // 5

// Task 5: Grade function
function getGrade(marks) {
  if (marks >= 90) return "A";
  if (marks >= 75) return "B";
  if (marks >= 50) return "C";
  return "Fail";
}
console.log("getGrade(92):", getGrade(92));
console.log("getGrade(80):", getGrade(80));
console.log("getGrade(40):", getGrade(40));

// Task 6: Mini-Project — Unit & Bill Toolkit
const cToF = c => (c * 9) / 5 + 32;
const fToC = f => ((f - 32) * 5) / 9;
const kmToMiles = km => km * 0.621371;
const calcTip = (bill, percent = 10) => (bill * percent) / 100;
const isEven = n => n % 2 === 0;

console.log("--- cToF ---", cToF(0), cToF(25), cToF(100));
console.log("--- fToC ---", fToC(32), fToC(77), fToC(212));
console.log("--- kmToMiles ---", kmToMiles(1), kmToMiles(5), kmToMiles(10));
console.log("--- calcTip ---", calcTip(500), calcTip(1000, 15), calcTip(250, 20));
console.log("--- isEven ---", isEven(2), isEven(7), isEven(0));
