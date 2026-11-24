export async function readTxtFile(path) {
  const file = Bun.file(path);
  return await file.text();
}

export async function readJsonFile(path) {
  const file = Bun.file(path);
  return await file.json();
}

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
