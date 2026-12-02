/*
In this list, the three most common IDs are 76, 57, and 43.
Surely, these are the IDs for the gizmos, contraptions, and apparatuses!
(Multiplying these IDs together gives 186276.)

Analyze your list of IDs.
What do you get if you multiply together the three IDs which appear most often?
*/
import { readTxtFile } from "../utils.js";

const input = await readTxtFile("day01/input.txt");

// obtenim un array amb cada linia del fitxer
const lines = input.split("\n");
// trec la darrera línea que és buida
lines.pop()

const rep = []

// compto les repeticions de cada linia
lines.forEach((line) => {
  rep[line] = (rep[line] || 0) + 1;
})

// ordeno les linies per repeticions
lines.sort((a, b) => rep[b] - rep[a]);

// elimino linies duplicades
const uniques = [...new Set(lines)];

const part1 = uniques[0] * uniques[1] * uniques[2]
console.log(part1)

const part2 = uniques[uniques.length - 1] * uniques[uniques.length - 2] * uniques[uniques.length - 3]
console.log(part2)


/*

const res = [0]
rep.forEach((value, index) => {
  //console.log(value, index)

  if (typeof value === "number") res.push([value, index])
})

//console.log(res)

const result = res[res.length - 1] * res[res.length - 2] * res[res.length - 3]
console.log(result)


*/
