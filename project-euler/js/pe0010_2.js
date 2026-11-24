function isPrime(n) {
  if (n < 2) return false;
  if (n === 2) return true;
  if (n % 2 === 0) return false;

  const limit = Math.floor(Math.sqrt(n));
  for (let i = 3; i <= limit; i += 2) {
    if (n % i === 0) return false;
  }
  return true;
}

console.time("pe0010_2");

const limit = 2_000_000;

let sum = 0;

for (let i = 2; i < limit; i++) {
  if (isPrime(i)) {
    sum += i;
  }
}

console.log(sum);

console.timeEnd("pe0010_2");
