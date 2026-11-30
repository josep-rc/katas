export async function readTxtFile(path) {
  const file = Bun.file(path);
  return await file.text();
}

export async function readJsonFile(path) {
  const file = Bun.file(path);
  return await file.json();
}

// Devuelve true si n es primo
export function isPrime(n) {
  if (n < 2) return false;
  if (n === 2) return true;
  if (n % 2 === 0) return false;

  const limit = Math.floor(Math.sqrt(n));
  for (let i = 3; i <= limit; i += 2) {
    if (n % i === 0) return false;
  }
  return true;
}

// Devuelve el número de divisores de n
export function numDivisors(n) {
    if(n===1) return 1
    let sum = 0
    let nSqrt = Math.floor(Math.sqrt(n)) + 1
    for (let i = 1; i < nSqrt; i++) {
        if(n%i===0) {
            sum+=2
        }
    }
    return sum
}
