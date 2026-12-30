const expenses = [
  { item: "Groceries", category: "food", amount: 85 },
  { item: "Bus pass", category: "transport", amount: 40 },
  { item: "Lunch", category: "food", amount: 22 },
  { item: "Headphones", category: "electronics", amount: 120 },
];

const totalSpent = expenses.reduce((total, expense) => total + expense.amount, 0);
const foodExpenses = expenses.filter((expense) => expense.category === "food");
const uppercaseItemNames = expenses.map((expense) => expense.item.toUpperCase());
const biggestExpense = expenses.reduce((biggest, expense) =>
  expense.amount > biggest.amount ? expense : biggest
);

console.log({
  totalSpent,
  foodExpenses,
  uppercaseItemNames,
  biggestExpense,
});
