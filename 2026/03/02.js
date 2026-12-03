import fs from "fs";

const input = fs.readFileSync("input.txt", "utf-8").trim().split("\n");
const grid = input.map((row) => row.split(""));

const TREE = "#";
let squares = 0;

for (let row = 0; row < grid.length; row++) {
    const currentRow = grid[row];

    for (let col = 0; col < currentRow.length - 1; col++) {
        const currentElement = currentRow[col];

        if (currentElement == TREE) {
            // found a tree. lets check for (rotated) square

            for (let deltaRow = 0; deltaRow + row < grid.length; deltaRow++) {
                for (
                    let deltaCol = 1;
                    deltaCol + col < currentRow.length;
                    deltaCol++
                ) {
                    try {
                        if (grid[row + deltaRow][col + deltaCol] == TREE) {
                            // found a pair of trees. check if there are two more that complete the square
                            console.log(
                                `Found (${row},${col}) and (${row + deltaRow},${col + deltaCol})`,
                            );

                            if (
                                grid[row + deltaRow + deltaCol][
                                    col + deltaCol - deltaRow
                                ] == TREE &&
                                grid[row + deltaCol][col - deltaRow] == TREE
                            ) {
                                console.log("created a square");
                                squares++;
                            }
                        }
                    } catch {}
                }
            }
        }
        // console.log(grid[row][col]);
    }
}

console.log(squares);
// console.log(grid);
