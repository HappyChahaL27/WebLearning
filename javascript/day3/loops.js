// let line=0;
// for(let i = 0; i < 5; i++) {
 
//     line=line+i;
//     console.log(line);
// }
// console.log(line);


// for (let i = 0; i < 5; i++) {
//   console.log(i);
// }
let text = "  JavaScript  ";

text.length;                // 12: character count
text.toUpperCase();         // "  JAVASCRIPT  "
text.toLowerCase();         // "  javascript  "
text.trim();                // "JavaScript": remove outer spaces
text.includes("Script");    // true
text.startsWith("  Java");  // true
text.endsWith("  ");        // true
text.indexOf("a");          // 2: position of first match
text.slice(2, 12);          // "JavaScript": extract part
text.replace("Java", "Type"); // "  TypeScript  "
text.split(" ");            // ["", "", "JavaScript", "", ""]

// Review: adding numbers vs. building a string in a loop
let sum = 0;
for (let i = 0; i < 5; i++) {
  sum += i; // numeric addition: 0 + 1 + 2 + 3 + 4
}
console.log(sum); // 10

let numbersAsText = "";
for (let i = 0; i < 5; i++) {
  numbersAsText += i + " "; // string concatenation: "0 1 2 3 4 "
}
console.log(numbersAsText); // prints once, after the loop

// Put console.log inside the loop to print each intermediate value:
let runningTotal = 0;
for (let i = 0; i < 5; i++) {
  runningTotal += i;
  console.log(runningTotal); // 0, then 1, then 3, then 6, then 10
}

// IMPORTANT: trim() is only for strings; JavaScript numbers do not have trim().
let paddedText = "  42  ";
console.log(paddedText.trim()); // "42" - removes spaces from a string

let integerValue = 42; // JavaScript uses the Number type for integers and decimals
console.log(integerValue); // 42 - print the number directly
// integerValue.trim(); // Error: trim is not a function on a number
console.log(integerValue.toString()); // "42" - convert the number to a string if needed

// Template literals use backticks (`), not single quotes (').
// ${...} inserts a variable or expression into the string.
let a = "Hello";
let b = "World";

let joinedWithPlus = a + " " + b;
let joinedWithTemplate = `${a} ${b}`;

console.log(joinedWithPlus);       // Hello World
console.log(joinedWithTemplate);   // Hello World
console.log(`2 + 3 = ${2 + 3}`);   // 2 + 3 = 5