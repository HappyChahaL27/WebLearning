/*
  ============================================================
  DOUBT 2 — forEach() & push() DEEP DIVE (Side Question Notes)
  Run in terminal:  node doubt2.js
  (Or paste sections into browser DevTools Console with F12)
  ============================================================
  QUICK CHEAT SHEET:
  - arr.forEach((item, index, array) => { ... })
    -> runs your function ONCE for every item in the array
    -> returns `undefined` (does NOT build a new array)
    -> cannot use `break` or `continue` inside it

  WHEN TO USE WHAT:
  - Just run code for each item?  -> forEach()
  - Want a NEW transformed array?  -> map()
  - Need to stop early (break)?    -> for...of or for loop

  push() QUICK RULE:
  - arr.push(w)             -> adds `w` as it is
  - arr.push(w.toUpperCase()) -> changes `w` first, then adds it
  - arr.push()              -> empty! adds NOTHING
*/

console.log("=== ORIGINAL QUOTE: forEach() WITH item & index ===");

const friends = ["Ali", "Sam", "Dev"];
friends.forEach((friend, index) => {
  console.log(`${index + 1}. Hi ${friend}`);
});
/*
  Step-by-step trace:
  Turn 1: friend = "Ali", index = 0, index + 1 = 1 -> "1. Hi Ali"
  Turn 2: friend = "Sam", index = 1, index + 1 = 2 -> "2. Hi Sam"
  Turn 3: friend = "Dev", index = 2, index + 1 = 3 -> "3. Hi Dev"

  Why `index + 1`?
  JavaScript starts counting indexes at 0, while humans prefer 1, 2, 3.
*/


console.log("\n=== 10 MORE forEach() EXAMPLES ===");

// Example 1: Only the item (leave out `index` when you don't need it)
console.log("\n-- Example 1: Only the item --");
const colors = ["Red", "Green", "Blue"];
colors.forEach(color => {
  console.log(color);
});

// Example 2: Do math on each number
console.log("\n-- Example 2: Math on each number --");
[2, 5, 10].forEach(num => {
  console.log(`${num} x 2 = ${num * 2}`);
});

// Example 3: Show the real 0-based index
console.log("\n-- Example 3: Real 0-based index --");
const days = ["Mon", "Tue", "Wed"];
days.forEach((day, index) => {
  console.log(`Index ${index} is ${day}`);
});

// Example 4: Add up a running total
console.log("\n-- Example 4: Running total --");
const prices = [100, 250, 50];
let total = 0;
prices.forEach(price => {
  total += price;
});
console.log("Total:", total); // 400

// Example 5: Use if / else inside forEach
console.log("\n-- Example 5: if / else inside forEach --");
const marks = [35, 80, 42, 91];
marks.forEach(mark => {
  if (mark >= 50) {
    console.log(`${mark} -> Pass`);
  } else {
    console.log(`${mark} -> Fail`);
  }
});

// Example 6: Count items matching a rule
console.log("\n-- Example 6: Count matching items --");
const temps = [22, 34, 28, 37, 31];
let hotDays = 0;
temps.forEach(t => {
  if (t > 30) hotDays++;
});
console.log("Hot days:", hotDays); // 3

// Example 7: Loop over an array of objects
console.log("\n-- Example 7: Array of objects --");
const students = [
  { name: "Happy", age: 20 },
  { name: "Asha", age: 24 },
];
students.forEach(student => {
  console.log(`${student.name} is ${student.age} years old`);
});

// Example 8: Push transformed results into another array
// (Note: .map() is shorter for this exact job!)
console.log("\n-- Example 8: Push uppercase into new array --");
const words = ["hi", "js", "dev"];
const upper = [];
words.forEach(w => {
  upper.push(w.toUpperCase());
});
console.log(upper); // [ 'HI', 'JS', 'DEV' ]

// Example 9: Optional 3rd parameter (the full array itself)
console.log("\n-- Example 9: 3rd parameter (full array) --");
const nums = [10, 20, 30];
nums.forEach((n, i, arr) => {
  console.log(`${n} (item ${i + 1} of ${arr.length})`);
});

// Example 10: Common trap — forEach returns `undefined`!
console.log("\n-- Example 10: Return value trap --");
const result = [1, 2, 3].forEach(n => n * 2);
console.log("forEach returned:", result); // undefined
console.log("map returns:", [1, 2, 3].map(n => n * 2)); // [ 2, 4, 6 ]


console.log("\n=== FOLLOW-UP DOUBT: push() WITH vs WITHOUT toUpperCase() ===");

// 1. Copy as-is (put `w` inside push!)
const copy = [];
words.forEach(w => {
  copy.push(w);
});
console.log("push(w):", copy); // [ 'hi', 'js', 'dev' ]

// 2. Empty push() does NOTHING
const empty = [];
words.forEach(w => {
  empty.push();
});
console.log("push():", empty); // []

// 3. Do something else instead of uppercase
const excited = [];
words.forEach(w => {
  excited.push(w + "!");
});
console.log('push(w + "!"):', excited); // [ 'hi!', 'js!', 'dev!' ]

// 4. Shortest way to copy an array (no loop needed)
const quickCopy = [...words];
console.log("[...words]:", quickCopy); // [ 'hi', 'js', 'dev' ]
