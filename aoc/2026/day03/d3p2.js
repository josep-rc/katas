const map = `
  #...#
  .....
  .....
  .....
  #...#
`;

const map1 = `
.#..#
.....
.....
.#..#
.....`;

const map2 = `
  .#...
  ....#
  .....
  #....
  ...#.
`;

const map3 = `
  ..#..
  .....
  #...#
  .....
  ..#..
`;

const map4 = `
  ..#....
  ....#..
  .#....#
  ...#...
  #....#.
  ..#....
  ....#..
`;

const map5 = `
  #..#..#
  .......
  .......
  #..#..#
  .......
  .......
  #..#..#
`;

const map6 = `
  #.###
  .##.#
  ##.##
  .#.#.
  .##.#
`;

const map7 = `
  #######
  #######
  #######
  #######
  #######
  #######
  #######
`;



//import { readTxtFile } from "../utils.js";

//const map = await readTxtFile("day03/input.txt");


getSquares(map)
getSquares(map1)
getSquares(map2)
getSquares(map3)
getSquares(map4)
getSquares(map5)
getSquares(map6)
getSquares(map7)





function getSquares(map) {

  const lines = map
    .split("\n")
    .filter((line) => line.length > 0)
    .map((line) => line.trim());

  let squares = 0;

  let refX = 0;
  let refY = 0;
  let ancX = 0;
  let ancY = 0;
  let difX = 0;
  let difY = 0;
  const numLines = lines.length;
  const numColumns = lines[0].length;

  for (let line = 0; line < numLines; line++) {
    for (let column = 0; column < numColumns; column++) {
      // ref point
      if (lines[line][column] === "#") {
        refY = line;
        refX = column;
        //console.log("refX:", refX, "refY:", refY);
        for (let i = line + 1; i < numLines; i++) {
          for (let j = 0; j < numColumns; j++) {
            if (lines[i][j] === "#") {
              ancX = j;
              ancY = i;
              // console.log("anc", ancX, ancY)
              difX = ancX - refX;
              difY = ancY - refY;
              // console.log("dif", difX, difY)
              if (
                ancY - difX >= 0 &&
                ancY - difX < numLines &&
                ancX + difY >= 0 &&
                ancX + difY < numColumns &&
                refY - difX >= 0 &&
                refY - difX < numLines &&
                refX + difY >= 0 &&
                refX + difY < numColumns &&
                ancY - difX > refY // per q no busqui cap amunt
              ) {
                if (lines[ancY - difX][ancX + difY] === "#") {
                  if (lines[refY - difX][refX + difY] === "#") {
                    // console.log("square found");
                    // console.log("-- dif X:", difX, "Y:", difY);
                    // console.log("-- anc X:", ancX, "Y:", ancY);
                    // console.log("tree 3 X:", ancX + difY, "Y:", ancY - difX)
                    // console.log("tree 4 X:", refX + difY, "Y:",  refY - difX)
                    // console.log("------------")
                    squares++;
                  }
                }
              }
            }
          }
        }
      }
    }
  }
  console.log("squares:", squares)
  return squares;
}
