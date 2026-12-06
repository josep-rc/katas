/* const map = `
  #...#
  .....
  .....
  .....
  #...#
`; */

/* const map=`.#..#
.....
.....
.#..#
.....`
 */

/* const map =`
  #####
  #####
  #####
  #####
  #####
  ` */

import { readTxtFile } from "../utils.js";

const map = await readTxtFile("day03/input.txt");

const lines = map
  .split("\n")
  .filter((line) => line.length > 0)
  .map((line) => line.trim());

console.log(lines);

let squares = 0;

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

console.log("squares: ", squares) // 359
