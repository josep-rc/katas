/* const map = `
  #...#
  .....
  .....
  .....
  #...#
`; */

const map = `
.#..#
.....
.....
.#..#
.....`;

/* const map =`
  #####
  #####
  #####
  #####
  #####
  ` */

//import { readTxtFile } from "../utils.js";

//const map = await readTxtFile("day03/input.txt");

const lines = map
  .split("\n")
  .filter((line) => line.length > 0)
  .map((line) => line.trim());

console.log(lines);

let squares = 0;
/*
for (let i = 0; i < lines.length; i++) {
  for (let j = 0; j < lines[i].length; j++) {
    if (lines[i][j] === "#") {
      // console.log(i, j);
      for (let y = j + 1; y < lines[i].length; y++) {
        if (lines[i][y] === "#") {
          let distance = y - j;
          //console.log("distance", distance);
          if (i + distance < lines.length) {
            if (
              lines[i + distance][j] === "#" &&
              lines[i + distance][y] === "#"
            ) {
              console.log("square", i, j, y, distance);
              squares++;
            }
          }
        }
      }
    }
  }
}
 */

let refX = 0;
let refY = 0;
let ancX = 0;
let ancY = 0;
let size = 0;
let difX = 0;
let difY = 0;

for (let line = 0; line < lines.length; line++) {
  for (let column = 0; column < lines[line].length; column++) {
    // ref point
    if (lines[line][column] === "#") {
      refY = line;
      refX = column;
      console.log("tree", refX, refY);
      for (let i = line + 1; i < lines.length; i++) {
        for (let j = 0; j < lines[i].length; j++) {
          if (lines[i][j] === "#") {
            ancX = j;
            ancY = i;
            console.log(refX, refY, ancX, ancY);
            if (refX === ancX) {
              size = ancY - refY;
              difX = 0
              difY = 0
            } else {
              difX = ancX - refX;
              difY = - difX
            }
          }
        }
      }
    }
  }
}

console.log("squares: ", squares);
