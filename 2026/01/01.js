import fs from "node:fs";
const input = fs.readFileSync("input.txt", "utf-8").trim().split("\n");

const found = [];
const mostCommon = 3;
let sum = 1;


input.forEach(element => {
    const existing = found.find(obj => Object.hasOwn(obj, element));

    if (existing) {
        existing[element]++;
    } else {
        found.push({ [element]: 1 });
    }
});

// order the values
found.sort((a, b) => Object.values(b)[0] - Object.values(a)[0]);

for (let i = 0; i < found.length; i++) {
    if (i == mostCommon) break;

    sum *= Object.keys(found[i])[0]
}


console.log(found, sum);