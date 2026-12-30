/*
  ============================================================
  DAY 7 — MODERN ARRAY & STRING SUPERPOWERS (Revision File)
  Run in terminal:  node day7-modern-methods.js
  ============================================================
  QUICK CHEAT SHEET:
  - String tools -> .trim() .slice() .replace() .split() .startsWith()
  - forEach()    -> run code for each item (returns undefined)
  - map()        -> TRANSFORM every item -> NEW array (same length!)
  - filter()     -> KEEP matching items  -> NEW array (shorter or same)
  - find()       -> FIRST matching item  -> single value (or undefined)
  - some()/every()-> ANY match? / ALL match? -> true / false
  - reduce()     -> COMBINE all items into ONE value (e.g. sum)
  - ...spread    -> copy/merge arrays & objects
  - ...rest      -> gather extra function arguments into an array
*/

console.log("=== DAY 7: GROUP 1 — STRING TOOLKIT ===");

// Example 1: trim() removes extra spaces from BOTH ends
const rawName = "   Happy   ";
console.log(`"${rawName.trim()}"`); // "Happy"

// Example 2: toUpperCase / toLowerCase
console.log("Rohtak".toUpperCase()); // ROHTAK
console.log("ROHTAK".toLowerCase()); // rohtak

// Example 3: slice(start, end) cuts out part of a string
const lang = "JavaScript";
console.log(lang.slice(0, 4));  // Java
console.log(lang.slice(4));     // Script
console.log(lang.slice(-6));    // Script (negative counts from end!)

// Example 4: replace() vs replaceAll()
const msg = "I like cats. My cats sleep.";
console.log(msg.replace("cats", "dogs"));    // only FIRST match
console.log(msg.replaceAll("cats", "dogs")); // ALL matches

// Example 5: split() turns text -> array, join() turns array -> text
const csv = "apple,banana,mango";
const items = csv.split(",");
console.log(items);              // ["apple", "banana", "mango"]
console.log(items.join(" - "));  // "apple - banana - mango"

// Example 6: startsWith / endsWith / includes
const file = "report.pdf";
console.log(file.startsWith("rep"));  // true
console.log(file.endsWith(".pdf"));   // true
console.log(file.includes("port"));   // true


console.log("\n=== DAY 7: GROUP 2 — forEach() ===");

// Example 7: forEach runs a function once per item (does NOT return a new array)
const friends = ["Ali", "Sam", "Dev"];
friends.forEach((friend, index) => {
  console.log(`${index + 1}. Hi ${friend}`);
});


console.log("\n=== DAY 7: GROUP 3 — map() (TRANSFORM) ===");

const numbers = [1, 2, 3, 4];

// Example 8: Double every number (original unchanged!)
const doubled = numbers.map(n => n * 2);
console.log("Doubled:", doubled);  // [2, 4, 6, 8]
console.log("Original:", numbers); // [1, 2, 3, 4]

// Example 9: Turn numbers into formatted strings
const priceTags = [100, 250, 500].map(p => `Rs. ${p}`);
console.log(priceTags); // ["Rs. 100", "Rs. 250", "Rs. 500"]

// Example 10: Extract one field from an array of objects (SUPER common!)
const users = [
  { name: "Happy", age: 20 },
  { name: "Asha", age: 24 },
  { name: "Kabir", age: 17 },
];
const names = users.map(u => u.name);
console.log("Names:", names); // ["Happy", "Asha", "Kabir"]


console.log("\n=== DAY 7: GROUP 4 — filter() (KEEP MATCHES) ===");

// Example 11: Keep only even numbers
const evens = [1, 2, 3, 4, 5, 6].filter(n => n % 2 === 0);
console.log("Evens:", evens); // [2, 4, 6]

// Example 12: Keep only adults (age >= 18)
const adults = users.filter(u => u.age >= 18);
console.log("Adults:", adults);

// Example 13: Case-insensitive search
const fruits = ["Apple", "Banana", "Apricot", "Mango"];
const aFruits = fruits.filter(f => f.toLowerCase().startsWith("a"));
console.log("Starts with A:", aFruits); // ["Apple", "Apricot"]


console.log("\n=== DAY 7: GROUP 5 — find(), some(), every() ===");

// Example 14: find() returns the FIRST matching item (not an array!)
const firstAdult = users.find(u => u.age >= 18);
console.log("First adult:", firstAdult); // { name: "Happy", age: 20 }

// Example 15: find() returns undefined if nothing matches
const senior = users.find(u => u.age >= 60);
console.log("Senior:", senior); // undefined

// Example 16: some() -> true if AT LEAST ONE matches
console.log("Any minor?", users.some(u => u.age < 18)); // true

// Example 17: every() -> true ONLY if ALL match
console.log("All adults?", users.every(u => u.age >= 18)); // false
console.log("All positive?", [2, 5, 9].every(n => n > 0)); // true


console.log("\n=== DAY 7: GROUP 6 — reduce() (COMBINE INTO ONE VALUE) ===");

// Example 18: Sum of numbers
const sum = [10, 20, 30, 40].reduce((total, num) => total + num, 0);
console.log("Sum:", sum); // 100

// Example 19: Total price of a shopping cart
const cart = [
  { item: "Book", price: 200 },
  { item: "Pen", price: 50 },
  { item: "Bag", price: 750 },
];
const cartTotal = cart.reduce((total, product) => total + product.price, 0);
console.log("Cart total:", cartTotal); // 1000

// Example 20: Find the biggest number using reduce()
const biggest = [12, 45, 7, 89, 23].reduce((max, n) => (n > max ? n : max));
console.log("Biggest:", biggest); // 89


console.log("\n=== DAY 7: GROUP 7 — CHAINING METHODS (REAL-WORLD POWER) ===");

// Example 21: Adult names in UPPERCASE in one clean pipeline!
const adultUpperNames = users
  .filter(u => u.age >= 18)        // keep Happy & Asha
  .map(u => u.name.toUpperCase()); // ["HAPPY", "ASHA"]
console.log("Adult names:", adultUpperNames);

// Example 22: Total cost of items over Rs. 100
const expensiveTotal = cart
  .filter(p => p.price > 100)
  .reduce((acc, p) => acc + p.price, 0);
console.log("Expensive total:", expensiveTotal); // 950


console.log("\n=== DAY 7: GROUP 8 — SPREAD (...) & REST (...) ===");

// Example 23: Spread copies and merges arrays (without mutating!)
const a = [1, 2];
const b = [3, 4];
const merged = [...a, ...b, 5];
console.log("Merged:", merged); // [1, 2, 3, 4, 5]
console.log("Original a:", a);  // [1, 2]

// Example 24: Spread merges objects (right side wins on duplicate keys)
const base = { theme: "light", font: 14 };
const custom = { ...base, theme: "dark", zoom: 1.1 };
console.log("Custom:", custom); // { theme: "dark", font: 14, zoom: 1.1 }

// Example 25: Rest parameters gather ANY number of arguments into an array
function sumAll(...nums) {
  return nums.reduce((acc, n) => acc + n, 0);
}
console.log("sumAll:", sumAll(5, 10, 15, 20)); // 50


/*
  ============================================================
  DAY 7 PRACTICE TASKS (Try writing these below!)
  ============================================================
  1. Clean "   hello javascript   " -> trim it and turn it into "Hello javascript".
     (Hint: slice(0, 1).toUpperCase() + slice(1))
  2. Use map() on [2, 4, 6, 8] to return squares: [4, 16, 36, 64].
  3. Use filter() on [5, 12, 8, 20, 3, 15] to keep only numbers >= 10.
  4. Use reduce() on [100, 200, 50, 150] to compute the total and average.
  5. Mini-Project (Expense Analyzer):
     Given:
     const expenses = [
       { item: "Tea", category: "food", amount: 30 },
       { item: "Bus", category: "travel", amount: 50 },
       { item: "Lunch", category: "food", amount: 180 },
       { item: "Metro", category: "travel", amount: 40 },
       { item: "Book", category: "study", amount: 350 },
     ];
     - Compute total spent (reduce)
     - Filter only "food" expenses
     - Print all item names in UPPERCASE (map)
     - Find the single biggest expense (reduce)
*/
