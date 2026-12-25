# 10-Day JavaScript Roadmap (From Absolute Zero)

> [!TIP]
> **Daily Time Split (2 hours/day recommended — scale down to 1 hour if busy):**
> - **20 min** — Read concepts slowly (no memorizing, just understanding)
> - **45 min** — Type **every** example yourself (never copy-paste)
> - **40 min** — Solve the day's practice challenges without peeking
> - **15 min** — Build the tiny daily mini-project + recap what tripped you up

---

## How to Run Your Code Today (Pick One)
1. **Fastest (10 seconds, no install):** Open Chrome/Edge → press `F12` (or `Ctrl + Shift + I`) → click **Console** → type code → press **Enter** (`Shift + Enter` adds a new line).
2. **Best for Days 1–10:** Install **VS Code** + **Node.js** → save files as `day1.js` → run `node day1.js` in the terminal.
3. **Browser-based online editor:** Any online JS sandbox (PlayCode, JSFiddle, CodePen).

---

## Day-by-Day Plan & Targets

### Day 1 — Absolute Basics: First Output, Variables & Simple Data
**Today's Target:** Write and run 35+ tiny examples, understand how JavaScript stores and displays values, and complete 5 beginner exercises without copying.
- [ ] Print output with `console.log()`
- [ ] Write single-line (`//`) and multi-line (`/* */`) comments
- [ ] Store values with `let` and `const` (and know why `const` is the default)
- [ ] Recognize basic types: `string`, `number`, `boolean`, `null`, `undefined`
- [ ] Do basic math (`+`, `-`, `*`, `/`, `%`, `**`) and update variables (`+=`, `++`)
- [ ] Combine text with `+` and template literals `` `${}` ``
- [ ] Check types with `typeof` and read your first simple `if` statement
- **Mini-Project:** Print a formatted **Personal Intro Card** (name, age, city, birth year calculated from age, favorite hobby).

### Day 2 — Decisions & Logic: Making Code Think
**Today's Target:** Write programs that choose different actions based on conditions, and get comfortable with strict equality (`===`).
- [ ] Comparisons: `===`, `!==`, `>`, `<`, `>=`, `<=` (and why to avoid `==`)
- [ ] Logical operators: `&&` (AND), `||` (OR), `!` (NOT)
- [ ] `if`, `else if`, `else` chains
- [ ] Nested conditions & simplifying messy `if` statements
- [ ] `switch` statement (and `break`)
- [ ] Ternary operator: `condition ? valueIfTrue : valueIfFalse`
- [ ] Truthy vs. falsy values (`0`, `""`, `null`, `undefined`, `NaN`, `false`)
- **Mini-Project:** **Grade & Discount Calculator** — given a score (`0–100`), print letter grade + pass/fail; given a bill + membership flag, calculate final price.

### Day 3 — Loops: Making Code Repeat Work
**Today's Target:** Solve 15+ repetition problems without writing duplicate lines of code.
- [ ] `for` loop (start, condition, step)
- [ ] `while` loop and avoiding infinite loops
- [ ] `do...while` loop
- [ ] `break` (stop loop early) and `continue` (skip one turn)
- [ ] Counting up, counting down, skipping by 2s/5s
- [ ] Running totals (sum of `1` to `n`) and counters
- [ ] Nested loops (multiplication tables, star patterns)
- **Mini-Project:** **Times Table & FizzBuzz** — print tables for `1–10` and solve FizzBuzz (`1–100`).

### Day 4 — Functions: Reusable Building Blocks
**Today's Target:** Stop repeating logic by packaging code into clean functions with inputs and outputs.
- [ ] Function declarations: `function greet(name) { ... }`
- [ ] Parameters vs. arguments
- [ ] `return` vs. `console.log` (the #1 beginner confusion!)
- [ ] Default parameters (`name = "Guest"`)
- [ ] Function expressions & arrow functions (`const add = (a, b) => a + b`)
- [ ] Scope: global vs. function vs. block (`let`/`const`)
- [ ] Calling functions inside other functions
- **Mini-Project:** **Unit & Bill Toolkit** — write 5 pure functions (`cToF`, `fToC`, `kmToMiles`, `calcTip`, `isEven`) and test each with 3 inputs.

### Day 5 — Arrays: Working with Lists
**Today's Target:** Store, inspect, modify, and loop through lists of data confidently.
- [ ] Create arrays & access items by index (`0`-based)
- [ ] `.length` and accessing the last item (`arr[arr.length - 1]`)
- [ ] Add/remove: `push()`, `pop()`, `unshift()`, `shift()`
- [ ] Copy/cut: `slice()` vs. `splice()` (mutating vs. non-mutating)
- [ ] Search: `includes()`, `indexOf()`
- [ ] Loop with `for` and `for...of`
- [ ] Classic array problems: max, min, sum, average, reverse, remove duplicates
- **Mini-Project:** **Shopping Cart (Console Version)** — add items, remove an item, check if an item exists, print total count and numbered list.

### Day 6 — Objects & JSON: Grouping Real-World Data
**Today's Target:** Model real-world things (users, products, books) using key–value pairs and arrays of objects.
- [ ] Create objects & read properties (dot `.` vs. bracket `[]`)
- [ ] Add, update, and `delete` properties
- [ ] Check keys with `in`, `Object.keys()`, `Object.values()`, `Object.entries()`
- [ ] Methods (functions inside objects) & basic `this`
- [ ] Nested objects & arrays of objects (e.g., list of students/products)
- [ ] Destructuring (`const { name, age } = user`)
- [ ] JSON basics: `JSON.stringify()` and `JSON.parse()`
- **Mini-Project:** **Student Report Card System** — store 5 students as objects, calculate each student's average, find the top scorer, and print a JSON summary.

### Day 7 — Modern Array & String Methods (Superpowers Day)
**Today's Target:** Replace clumsy manual loops with clean, modern JavaScript methods used in real jobs.
- [ ] String toolkit: `toUpperCase()`, `toLowerCase()`, `trim()`, `slice()`, `replace()`, `split()`, `join()`, `startsWith()`
- [ ] `forEach()` (do something for each item)
- [ ] `map()` (transform every item into a new array)
- [ ] `filter()` (keep only matching items)
- [ ] `find()` (get the first matching item)
- [ ] `some()` and `every()`
- [ ] `reduce()` (combine all items into one value, like a sum)
- [ ] Spread `...` (copy/merge arrays & objects) & rest parameters
- [ ] Mid-plan checkpoint: solve 10 mixed problems (Days 1–7) without looking at notes
- **Mini-Project:** **Expense Analyzer** — given an array of `{ item, category, amount }`, compute total spent, filter by category, list names in uppercase, and find the biggest expense.

### Day 8 — JavaScript in the Browser (DOM & Events)
**Today's Target:** Connect JavaScript to a real HTML page so buttons, inputs, and text respond when a user clicks or types.
- [ ] Create a minimal `index.html` + `script.js` link
- [ ] Select elements: `document.querySelector()` & `document.querySelectorAll()`
- [ ] Change content: `textContent` (and when/why to be careful with `innerHTML`)
- [ ] Change style & classes: `element.style`, `classList.add/remove/toggle`
- [ ] Handle events: `addEventListener("click", ...)`, `"input"`, `"submit"`
- [ ] Prevent page reload on forms with `event.preventDefault()`
- [ ] Create & remove elements: `document.createElement()`, `appendChild()`, `remove()`
- [ ] Save simple data in the browser with `localStorage`
- **Mini-Project:** **Interactive Counter + Theme Switcher** (increment, decrement, reset, dark/light toggle, saved in `localStorage`).

### Day 9 — Asynchronous JavaScript & Talking to APIs
**Today's Target:** Understand code that takes time (timers, network requests) and fetch live JSON data from a public API.
- [ ] Sync vs. async intuition (why JS doesn't freeze the page while waiting)
- [ ] Timers: `setTimeout()`, `setInterval()`, `clearInterval()`
- [ ] Callbacks (why async functions take functions)
- [ ] Promises: `pending`, `fulfilled`, `rejected`, `.then()`, `.catch()`
- [ ] `async` and `await` (modern, readable async code)
- [ ] `fetch()` to call a public API & parse JSON (`await res.json()`)
- [ ] Error handling with `try / catch / finally`
- **Mini-Project:** **Live Quote / Joke / Advice Viewer** — button click fetches a random item from a free public API, shows a loading message, and handles errors cleanly.

### Day 10 — Capstone App, Debugging & Next Steps
**Today's Target:** Build one complete app from scratch, debug your own errors calmly, and verify you can think like a programmer.
- [ ] Debugging basics: `console.log`, `console.table`, breakpoints in browser DevTools
- [ ] Reading error messages (`ReferenceError`, `TypeError`, `SyntaxError`)
- [ ] Planning before coding (break big problems into tiny steps)
- [ ] Build **1 Capstone App** (pick one):
  - **Option A:** To-Do List App (add, complete, delete, filter, `localStorage`)
  - **Option B:** 5-Question Quiz App (score tracking, restart button)
  - **Option C:** Expense Tracker (add income/expense, live balance, delete entries)
- [ ] Review all weak spots from Days 1–9
- **Final Self-Check (no peeking):**
  - [ ] Explain the difference between `let` and `const`
  - [ ] Explain `===` vs `=`
  - [ ] Explain `return` vs `console.log`
  - [ ] Write a loop, a function, and a `map` + `filter` chain from memory
  - [ ] Fetch JSON from an API using `async/await` + `try/catch`

---

## 3 Golden Rules for Beginners
1. **Break code on purpose.** Change a quote, number, or operator, run it, and watch what happens. That builds intuition 5x faster than reading.
2. **Expect errors.** Seeing red text does *not* mean you're bad at coding — programmers read error messages all day.
3. **Rule of 15 minutes.** If stuck on one problem for 15 minutes, ask for a *hint* (not the full answer), then try again.
