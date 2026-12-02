// letters in numbers 1-1000
const ones = [
  "",
  "one",
  "two",
  "three",
  "four",
  "five",
  "six",
  "seven",
  "eight",
  "nine",
];
const teens = [
  "ten",
  "eleven",
  "twelve",
  "thirteen",
  "fourteen",
  "fifteen",
  "sixteen",
  "seventeen",
  "eighteen",
  "nineteen",
];
const tens = [
  "",
  "",
  "twenty",
  "thirty",
  "forty",
  "fifty",
  "sixty",
  "seventy",
  "eighty",
  "ninety",
];

function numberToWords(n) {
  if (n === 1000) return "onethousand";
  
  let words = "";
  
  if (n >= 100) {
    words += ones[Math.floor(n / 100)] + "hundred";
    n %= 100;
    if (n > 0) {
      words += "and";
    }
  }
  
  if (n >= 20) {
    words += tens[Math.floor(n / 10)];
    n %= 10;
  } else if (n >= 10) {
    words += teens[n - 10];
    n = 0;
  }
  
  if (n > 0) {
    words += ones[n];
  }
  
  return words;
}

let totalLetters = 0;
for (let i = 1; i <= 1000; i++) {
  totalLetters += numberToWords(i).length;
}

console.log(totalLetters);