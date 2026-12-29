/*
================================================================================
  JAVASCRIPT SIDE QUESTION NOTES (Q&A + Runnable Examples)
  Topic: Normal Functions vs Arrow Functions, `{ }` Trap, and `.reduce()`
================================================================================

  HOW TO RUN THIS FILE:
  1. In VS Code / Terminal (with Node.js installed):
       node js_side_questions_notes.js
  2. In Browser Console (F12 -> Console):
       Copy and paste any single section `{ ... }` and press Enter.

  CONTENTS:
    Q1: Difference between normal function & arrow function + when to use each
    Q2: 25 progressive examples (Very Basic -> Very Hard)
    Q3: Deep explanation of Example 7 (`{ }` code block vs object trap)
    Q4: Detailed explanation of `const sum = nums.reduce((acc, n) => acc + n, 0);`
    Q5: What the last `0` in `.reduce(..., 0)` means & how it decides where to stop
================================================================================
*/


/*
================================================================================
  Q1: What is the difference between a normal function and an arrow function?
      At what specific places do we use each, and what are their use cases?
================================================================================

  SUMMARY:
  Both take inputs, do work, and return output. For simple math functions they
  behave identically. The real differences show up in 5 places:

  | Feature                        | Normal (`function`)          | Arrow (`=>`)               |
  |--------------------------------|------------------------------|----------------------------|
  | Syntax                         | Longer                       | Shorter (auto-return)      |
  | Call before defining (Hoist)?  | YES                          | NO (ReferenceError)        |
  | Own `this` keyword?            | YES (depends on caller)      | NO (borrows outer scope)   |
  | Built-in `arguments` object?   | YES                          | NO (use `...args` instead) |
  | Use with `new` (constructor)?  | YES                          | NO (TypeError)             |

  WHEN TO USE NORMAL FUNCTION (`function`):
  1. Top-level, main helper functions (readable, hoisted).
  2. Object methods where `this` must refer to that object (or shorthand `greet() {}`).
  3. Browser DOM event handlers when you want `this` to be the clicked element.
  4. Constructor functions called with `new` (modern JS usually uses `class`).

  WHEN TO USE ARROW FUNCTION (`=>`):
  1. Short, one-line calculations (e.g. `const double = n => n * 2`).
  2. Callbacks inside array methods (`map`, `filter`, `reduce`) — #1 real-world use!
  3. Callbacks inside timers (`setTimeout`) or async code to keep outer `this`.
  4. Callbacks inside an object method so you don't accidentally lose `this`.

  EASY RULE OF THUMB:
  - Big, named, standalone function -> `function name() {}`
  - Short one-liner or callback inside another function -> `=>`
*/

console.log("\n===== Q1: Normal vs Arrow Basics =====");
{
  // 1. Shorter syntax & automatic return
  function add(a, b) {
    return a + b;
  }
  const addArrow = (a, b) => a + b;
  console.log("add:", add(2, 3), "| addArrow:", addArrow(2, 3));
  // Output: add: 5 | addArrow: 5

  // 2. Hoisting (calling before the line it is defined)
  sayHi(); // Works! Output: Hi
  function sayHi() {
    console.log("Hi");
  }
  // sayBye(); // ReferenceError: Cannot access 'sayBye' before initialization
  const sayBye = () => console.log("Bye");
  sayBye(); // Works AFTER it is defined! Output: Bye

  // 3. `this` keyword (biggest real difference)
  const user = {
    name: "Happy",
    normalGreet: function () {
      console.log("normalGreet:", this.name); // `this` = user -> "Happy"
    },
    arrowGreet: () => {
      console.log("arrowGreet:", this.name); // borrows outer `this` -> undefined
    },
  };
  user.normalGreet(); // Output: normalGreet: Happy
  user.arrowGreet();  // Output: arrowGreet: undefined
}


/*
================================================================================
  Q2: 25 Progressive Examples (Very Basic -> Very Hard)
      Comparing Normal Functions vs Arrow Functions
================================================================================
*/

console.log("\n===== Q2 - Level 1: Very Basic (1-5) =====");
{
  // Example 1: Zero parameters
  function sayHi() { return "Hi"; }
  const sayHiArrow = () => "Hi";
  console.log("Ex 1:", sayHi(), sayHiArrow());
  // Output: Ex 1: Hi Hi

  // Example 2: One parameter (parentheses optional in arrow)
  function double(n) { return n * 2; }
  const doubleArrow = n => n * 2;
  console.log("Ex 2:", double(4), doubleArrow(4));
  // Output: Ex 2: 8 8

  // Example 3: Multiple parameters (parentheses required)
  function add(a, b) { return a + b; }
  const addArrow = (a, b) => a + b;
  console.log("Ex 3:", add(3, 5), addArrow(3, 5));
  // Output: Ex 3: 8 8

  // Example 4: Multi-line body (both need { } and `return`)
  function checkPass(marks) {
    const passed = marks >= 40;
    return passed ? "Pass" : "Fail";
  }
  const checkPassArrow = marks => {
    const passed = marks >= 40;
    return passed ? "Pass" : "Fail";
  };
  console.log("Ex 4:", checkPass(75), checkPassArrow(30));
  // Output: Ex 4: Pass Fail

  // Example 5: Side-effect only (no return -> returns undefined)
  function logName(name) { console.log("Ex 5:", name); }
  const logNameArrow = name => { console.log("Ex 5:", name); };
  logName("Happy");     // Output: Ex 5: Happy
  logNameArrow("Alex"); // Output: Ex 5: Alex
}

console.log("\n===== Q2 - Level 2: Basic -> Intermediate (6-10) =====");
{
  // Example 6: TRAP — forgot `return` inside { } in an arrow function
  const brokenDouble = n => { n * 2 };
  const fixedDouble = n => n * 2;
  console.log("Ex 6:", brokenDouble(5), fixedDouble(5));
  // Output: Ex 6: undefined 10

  // Example 7: TRAP — returning an object from a short arrow function
  const brokenUser = name => { name: name };  // { } read as code block!
  const fixedUser = name => ({ name: name }); // wrap in ( )!
  console.log("Ex 7 broken:", brokenUser("Happy")); // Output: undefined
  console.log("Ex 7 fixed:", fixedUser("Happy"));   // Output: { name: 'Happy' }

  // Example 8: Default parameters (works the same in both)
  function greet(name = "Guest") { return `Hello, ${name}`; }
  const greetArrow = (name = "Guest") => `Hello, ${name}`;
  console.log("Ex 8:", greet(), "|", greetArrow("Happy"));
  // Output: Ex 8: Hello, Guest | Hello, Happy

  // Example 9: One-line ternary inside an arrow function
  const isEven = n => n % 2 === 0;
  const max = (a, b) => (a > b ? a : b);
  console.log("Ex 9:", isEven(7), max(4, 9));
  // Output: Ex 9: false 9

  // Example 10: Reading unlimited inputs — `arguments` (normal) vs `...nums` (arrow)
  function sumNormal() {
    let total = 0;
    for (let i = 0; i < arguments.length; i++) total += arguments[i];
    return total;
  }
  const sumArrow = (...nums) => {
    let total = 0;
    for (let i = 0; i < nums.length; i++) total += nums[i];
    return total;
  };
  console.log("Ex 10:", sumNormal(1, 2, 3), sumArrow(1, 2, 3));
  // Output: Ex 10: 6 6
  // Note: standalone arrow functions do NOT have `arguments`!
}

console.log("\n===== Q2 - Level 3: Intermediate (11-15) =====");
{
  // Example 11: Hoisting — normal declaration works BEFORE it is written
  console.log("Ex 11:", hoisted());
  function hoisted() { return "I work before my line!"; }
  // Output: Ex 11: I work before my line!

  // console.log(notHoisted()); // ReferenceError!
  const notHoisted = () => "I only work AFTER my line";
  console.log("Ex 11:", notHoisted());

  // Example 12: Real-world #1 arrow use case — array methods
  const nums = [1, 2, 3, 4];
  const doubled = nums.map(n => n * 2);
  const big = nums.filter(n => n >= 3);
  const sum = nums.reduce((acc, n) => acc + n, 0);
  console.log("Ex 12:", doubled, big, sum);
  // Output: Ex 12: [ 2, 4, 6, 8 ] [ 3, 4 ] 10

  // Example 13: Recursion (a function calling itself)
  function factorial(n) {
    return n <= 1 ? 1 : n * factorial(n - 1);
  }
  const factorialArrow = n => (n <= 1 ? 1 : n * factorialArrow(n - 1));
  console.log("Ex 13:", factorial(5), factorialArrow(5));
  // Output: Ex 13: 120 120

  // Example 14: IIFE (runs immediately without calling it later)
  const a = (function () { return "Normal IIFE"; })();
  const b = (() => "Arrow IIFE")();
  console.log("Ex 14:", a, "|", b);
  // Output: Ex 14: Normal IIFE | Arrow IIFE

  // Example 15: Function returning another function (closure / factory)
  function makeAdder(x) {
    return function (y) {
      return x + y;
    };
  }
  const makeAdderArrow = x => y => x + y;
  const add10 = makeAdderArrow(10);
  console.log("Ex 15:", makeAdder(10)(5), add10(5));
  // Output: Ex 15: 15 15
}

console.log("\n===== Q2 - Level 4: Hard (16-20) =====");
{
  // Example 16: Object method — arrow loses `this`!
  const player = {
    score: 42,
    normalGet: function () { return this.score; },
    shortGet() { return this.score; }, // clean shorthand (still normal!)
    arrowGet: () => this.score,         // borrows outer `this`!
  };
  console.log("Ex 16 normalGet:", player.normalGet()); // Output: 42
  console.log("Ex 16 shortGet:", player.shortGet());   // Output: 42
  console.log("Ex 16 arrowGet:", player.arrowGet());   // Output: undefined

  // Example 17: Classic nested callback bug (normal breaks, arrow fixes!)
  const kitchen = {
    dish: "Pasta",
    brokenTimer() {
      setTimeout(function () {
        console.log("Ex 17 Broken:", this.dish); // Output: undefined
      }, 10);
    },
    fixedTimer() {
      setTimeout(() => {
        console.log("Ex 17 Fixed:", this.dish);  // Output: Pasta
      }, 10);
    },
  };
  kitchen.brokenTimer();
  kitchen.fixedTimer();

  // Example 18: .call() / .apply() / .bind() — arrows IGNORE them for `this`
  const box = { score: 99 };
  function readNormal() { return this.score; }
  const readArrow = () => this.score;
  console.log("Ex 18 normal.call:", readNormal.call(box)); // Output: 99
  console.log("Ex 18 arrow.call:", readArrow.call(box));   // Output: undefined

  // Example 19: Constructors (`new`) — only normal functions work
  function Person(name) {
    this.name = name;
  }
  const p = new Person("Happy");
  console.log("Ex 19:", p.name); // Output: Happy

  const ArrowPerson = name => { this.name = name; };
  // new ArrowPerson("Happy"); // TypeError: ArrowPerson is not a constructor

  // Example 20: Prototype methods — arrow breaks `this`
  function Car(brand) {
    this.brand = brand;
  }
  Car.prototype.honk = function () { return `${this.brand} beep!`; };
  Car.prototype.badHonk = () => `${this.brand} beep!`;

  const myCar = new Car("BMW");
  console.log("Ex 20 honk:", myCar.honk());       // Output: BMW beep!
  console.log("Ex 20 badHonk:", myCar.badHonk()); // Output: undefined beep!
}

console.log("\n===== Q2 - Level 5: Very Hard (21-25) =====");
{
  // Example 21: Class method vs arrow class field (HUGE in React!)
  class Counter {
    count = 0;
    normalInc() {
      this.count++;
      return this.count;
    }
    arrowInc = () => {
      this.count++;
      return this.count;
    };
  }
  const c = new Counter();
  const detachedNormal = c.normalInc;
  const detachedArrow = c.arrowInc;
  // detachedNormal(); // TypeError: Cannot read properties of undefined (reading 'count')
  console.log("Ex 21 detachedArrow:", detachedArrow()); // Output: 1

  // Example 22: Multi-step currying (clean pipeline with nested arrows)
  const volume = length => width => height => length * width * height;
  console.log("Ex 22 full:", volume(2)(3)(4)); // Output: 24
  const boxBase2x3 = volume(2)(3);
  console.log("Ex 22 partial:", boxBase2x3(10)); // Output: 60

  // Example 23: Subtle `arguments` trap — arrow inherits OUTER function's `arguments`!
  function outer(a, b) {
    const inner = () => arguments[0] + arguments[1];
    return inner(99, 100); // 99 and 100 are IGNORED!
  }
  console.log("Ex 23:", outer(2, 3));
  // Output: Ex 23: 5 (uses outer's 2 and 3, NOT 99 and 100!)

  // Example 24: `new.target` — detect if called with `new` (normal functions only)
  function CheckCall() {
    console.log("Ex 24 Called with new?", Boolean(new.target));
  }
  CheckCall();     // Output: false
  new CheckCall(); // Output: true
  // Arrow functions cannot have their own `new.target`.

  // Example 25: Generator functions (`function*` + `yield`) — NO arrow version exists!
  function* numberStream() {
    yield 10;
    yield 20;
    yield 30;
  }
  const stream = numberStream();
  console.log("Ex 25:", stream.next().value, stream.next().value, stream.next().value);
  // Output: Ex 25: 10 20 30
}


/*
================================================================================
  Q3: Deep Explanation of Example 7
      "What does `{ }` mean and how does the function block affect it?"
================================================================================

  `{ }` has TWO completely different jobs in JavaScript:
    Job 1: Code Block ("do these instructions") — used in `if {}`, `for {}`, `function {}`
    Job 2: Object ("a bundle of labeled data") — `{ name: "Happy", age: 20 }`

  STRICT JS RULE:
  Whenever `{` comes RIGHT AFTER `=>`, JavaScript ALWAYS thinks it is
  Job 1 (a function code block), NEVER an object!

  So JavaScript reads:
    const brokenUser = name => { name: name };
  as:
    const brokenUser = name => {
      name: name; // treated as a rare JS "label" + useless expression, NOT an object!
      // No `return` -> returns `undefined`!
    };

  Proof: adding a second property crashes:
    // const alsoBroken = name => { name: name, age: 20 };
    // SyntaxError: Unexpected token ':'

  TWO FIXES:
    Fix 1 (Explicit): keep outer `{ }` as the block and write `return { ... }`
    Fix 2 (Shortcut): wrap the object in `( )` so JS sees `=> (` instead of `=> {`

  ONE-LINE RULE TO REMEMBER FOREVER:
    `=> { ... }`   -> Instructions (you must write `return`).
    `=> ({ ... })` -> Object value (returned automatically).
*/

console.log("\n===== Q3: Deep Dive into Example 7 (`{ }` trap) =====");
{
  // Normal function (no confusion: outer `{ }` = block, inner `{ }` = object)
  function makeUser(name) {
    return { name: name };
  }
  console.log("Normal:", makeUser("Happy")); // Output: { name: 'Happy' }

  // Broken arrow
  const brokenUser = name => { name: name };
  console.log("Broken arrow:", brokenUser("Happy")); // Output: undefined

  // Fix 1: Explicit block + return
  const makeUser1 = name => {
    return { name: name };
  };
  console.log("Fix 1:", makeUser1("Happy")); // Output: { name: 'Happy' }

  // Fix 2: Wrap object in parentheses ( )
  const makeUser2 = name => ({ name: name });
  console.log("Fix 2:", makeUser2("Happy")); // Output: { name: 'Happy' }

  // Example A: Multiple properties
  const createStudent = (name, age) => ({ name: name, age: age });
  console.log("Ex A:", createStudent("Happy", 20)); // Output: { name: 'Happy', age: 20 }

  // Example B: Returning objects inside .map()
  const names = ["Happy", "Alex"];
  const users = names.map(name => ({ name: name, active: true }));
  console.log("Ex B:", users);
  // Output: [ { name: 'Happy', active: true }, { name: 'Alex', active: true } ]

  // Example C: Bonus shorthand (when key name === variable name)
  const makeUserShort = name => ({ name });
  console.log("Ex C:", makeUserShort("Happy")); // Output: { name: 'Happy' }
}


/*
================================================================================
  Q4: Explain this line in detail:
      const sum = nums.reduce((acc, n) => acc + n, 0);
================================================================================

  BIG PICTURE:
  `.reduce()` is a built-in loop that squashes a whole list down into ONE value.

  PIECE-BY-PIECE:
  - `const sum =`          -> saves the final single result (10).
  - `nums.reduce(fn, 0)`   -> runs `fn` once for every item; takes 2 arguments:
                              (1) arrow function, (2) starting value of `acc`.
  - `acc` (accumulator)    -> the running total carried from turn to turn.
  - `n`                    -> the current item from `nums` on this turn.
  - `=> acc + n`           -> adds `n` to `acc` and returns the new total
                              (which becomes the NEXT turn's `acc`).
  - `, 0`                  -> starting value of `acc` before Turn 1.

  STEP-BY-STEP TRACE for `nums = [1, 2, 3, 4]`:
    Start: acc = 0
    Turn 1: acc = 0, n = 1 -> returns 0 + 1 = 1  (new acc = 1)
    Turn 2: acc = 1, n = 2 -> returns 1 + 2 = 3  (new acc = 3)
    Turn 3: acc = 3, n = 3 -> returns 3 + 3 = 6  (new acc = 6)
    Turn 4: acc = 6, n = 4 -> returns 6 + 4 = 10 (loop ends -> sum = 10!)
*/

console.log("\n===== Q4: `.reduce()` Detailed Breakdown =====");
{
  const nums = [1, 2, 3, 4];

  // Day 3 style (for loop equivalent)
  let acc = 0; // same as `, 0`
  for (let i = 0; i < nums.length; i++) {
    const n = nums[i];
    acc = acc + n; // same as `=> acc + n`
  }
  const sumLoop = acc;
  console.log("for loop sum:", sumLoop); // Output: 10

  // Modern style (.reduce)
  const sumReduce = nums.reduce((acc, n) => acc + n, 0);
  console.log("reduce sum:", sumReduce); // Output: 10

  // Mini-experiments
  console.log("Start at 100:", nums.reduce((acc, n) => acc + n, 100)); // Output: 110
  console.log("Multiply (start 1):", nums.reduce((acc, n) => acc * n, 1)); // Output: 24
  console.log("Empty array safe:", [].reduce((acc, n) => acc + n, 0)); // Output: 0

  // Common trap: curly braces without `return` -> returns `undefined`!
  // (Every turn returns `undefined`, so the final result is `undefined`.)
  console.log("Trap (no return):", nums.reduce((acc, n) => { acc + n }, 0)); // Output: undefined
  console.log("Fixed (with return):", nums.reduce((acc, n) => { return acc + n; }, 0)); // Output: 10
}


/*
================================================================================
  Q5: Does the last `0` mean "start at index 0"?
      And how does `.reduce()` decide where to STOP?
================================================================================

  1. NO! The last `0` is the STARTING VALUE of `acc` (the running total),
     NOT the starting index in the array.
     Proof: if you put `500`, there is no index 500 — it still starts at the
     first item and adds everything onto `500`!

  2. HOW IT KNOWS WHERE TO STOP:
     You don't tell it — the array itself decides!
     `.reduce()` automatically reads `nums.length`. It ALWAYS:
       - Starts at the FIRST item (index 0)
       - Moves one by one through every item
       - Stops automatically right after the LAST item (index `nums.length - 1`)

  3. WHAT IF YOU WANT TO STOP EARLY?
     `.reduce()` cannot use `break`. Either:
       - Cut the array first with `.slice(0, 2)` before `.reduce()`, OR
       - Use a regular `for` loop with `break`.
*/

console.log("\n===== Q5: Starting Value vs Stopping Point in `.reduce()` =====");
{
  const nums = [10, 20, 30];

  // Proof that the last argument is `acc`'s starting total, NOT an array index
  const result = nums.reduce((acc, n) => acc + n, 500);
  console.log("Start acc at 500:", result); // Output: 560 (500 + 10 + 20 + 30)

  // Using only the first 2 items via .slice(0, 2)
  const firstTwoSum = [10, 20, 30, 40].slice(0, 2).reduce((acc, n) => acc + n, 0);
  console.log("First 2 items only:", firstTwoSum); // Output: 30
}
