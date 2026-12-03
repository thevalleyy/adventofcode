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
            // found a tree! is there another one in the same row?
            for (let i = col + 1; i < currentRow.length; i++) {
                if (currentRow[i] == TREE) {
                    const delta = i - col;

                    // found another tree in the same row. is there a square?
                    console.log(
                        `Found (${row},${col}) and (${row},${i}) with delta ${delta}`,
                    );

                    try {
                        if (
                            grid[row + delta][col] == TREE &&
                            grid[row + delta][col + delta] == TREE
                        )
                            squares++;
                    } catch {} // ignore error, since its index out of bounds
                }
            }
        }
        // console.log(grid[row][col]);
    }
}

console.log(squares);
// console.log(grid);
