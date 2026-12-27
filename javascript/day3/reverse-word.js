const word = "happy";
let reversedWord = "";

// JavaScript string positions (indexes) start at 0, not 1:
// word:  h  a  p  p  y
// index: 0  1  2  3  4
// So word[0] is "h", word[1] is "a", and word[4] is "y".
// word.length is 5, but the last index is 4 (length - 1).
// word[5] would be undefined because there is no character at index 5.
//
// This loop starts at the last character's index (4), then counts backward
// by 1 each time. It includes index 0 and stops after that.
// The indexes visited are 4, 3, 2, 1, 0, giving the characters y, p, p, a, h.
for (let index = word.length - 1; index >= 0; index--) {
  // Add the character at this index to the end of the reversed string.
  reversedWord += word[index];
}

console.log(reversedWord); // "yppah"
