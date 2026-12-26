const bill = 1200;
const isMember = true;
let finalBill;

if (isMember && bill >= 1000) {
  finalBill = bill * 0.8;
  console.log("Member discount applied: 20% off"); // 20% off
} else if (bill >= 1000) {
  finalBill = bill * 0.9; // 10% off
  console.log("Regular discount applied: 10% off");
} else {
  finalBill = bill;       // no discount
  console.log("No discount applied");
}

console.log(`Final bill: ${finalBill}`);
// Output: Final bill: 960