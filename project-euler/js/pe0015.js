const gridSize = 20;

let paths = 1;

for (let i = 1; i <= gridSize; i++) {
  paths *= (gridSize + i) / i;
}

console.log(Math.floor(paths)+1); 