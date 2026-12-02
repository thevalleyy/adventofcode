import fs from "fs";

const input = fs.readFileSync("input.txt", "utf-8").trim().split("\n");
const rows = input.length;
const cols = input[0].length;

let sum = 0;

while (true) {
    /** @type {number[][]} */
    const partial = [];

    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            const item = input[i][j];
            if (item != "@") continue;

            let neighbours = 0;

            for (let k = -1; k <= 1; k++) {
                for (let m = -1; m <= 1; m++) {
                    try {
                        if (!k && !m) continue; // dont count the item itself, only the neighbours

                        if (input[i + k][j + m] == "@") neighbours++;
                    } catch {}
                }
            }

            if (neighbours < 4) {
                partial.push([i, j]);
            }
            // save the coordinates to remove all paper rolls at the end
        }
    }

    // we have determined all accessible paper rolls, so lets count them
    sum += partial.length;

    console.log(
        "found " +
            partial.length +
            " accessible paper rolls, now removing them.",
    );

    // remove the accessible paper rolls
    partial.forEach((coords) => {
        input[coords[0]] =
            input[coords[0]].substring(0, coords[1]) +
            "x" +
            input[coords[0]].substring(coords[1] + 1);
    });

    console.log(input);

    if (!partial.length) break;
}

console.log(sum);
