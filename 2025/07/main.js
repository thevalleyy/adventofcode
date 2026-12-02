import fs from "fs";
const input = fs.readFileSync("input.txt", "utf-8").trim().split("\n");

const timelines = new Array(input.length).fill(
    new Array(input[0].length).fill(0),
);
timelines[0] = new Array(input[0].length).fill(1);

// console.log(input);
// reverse after console log since i for gods sake cannot wrap my head around walking the array backwards
input.reverse();

// start at index 1, since at index 0 every position is a valid timeline

for (let i = 1; i < input.length; i++) {
    const row = input[i];

    for (let j = 0; j < row.length; j++) {
        if (row.charAt(j) == "^") {
            timelines[i][j] = timelines[i - 1][j - 1] + timelines[i - 1][j + 1];
        } else {
            timelines[i][j] = timelines[i - 1][j];
        }
    }

    console.log(row, timelines[i]);
}

// print the final result
console.log(
    timelines[timelines.length - 1][input[input.length - 1].indexOf("S")],
);
