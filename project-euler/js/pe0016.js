// sum of the digits of 2^1000
const num = BigInt(2) ** BigInt(1000);
const sum = num.toString().split('').reduce((acc, digit) => acc + parseInt(digit), 0);

console.log(sum);