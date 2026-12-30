const numbers = [100, 200, 50, 150];
const total = numbers.reduce((sum, number) => sum + number, 0);
const average = total / numbers.length;

console.log({ total, average });
