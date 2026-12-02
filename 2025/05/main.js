import fs from "fs";

const input = fs.readFileSync("input.txt", "utf-8").trim().split("\n");

/** @type {number[][]} */
const fresh = [];

input.forEach((line) => {
    if (line.includes("-")) fresh.push(line.split("-").map(Number));
});

fresh.sort((a, b) => b[0] - a[0]);
console.log(fresh);

for (let i = 0; i < fresh.length; i++) {
    let start = fresh[i][0];

    for (let j = i + 1; j < fresh.length; j++) {
        if (start >= fresh[j][0] && start <= fresh[j][1]) {
            // start is within boundaries of fresh[j]
            start = fresh[j][0];
        }
    }

    fresh[i][0] = start;
}
console.log(fresh);

fresh.sort((a, b) => a[1] - b[1]);
console.log(fresh);

for (let i = 0; i < fresh.length; i++) {
    let end = fresh[i][1];

    for (let j = i + 1; j < fresh.length; j++) {
        if (end >= fresh[j][0] && end <= fresh[j][1]) {
            // end is within boundaries of fresh[j]
            end = fresh[j][1];
        }
    }

    fresh[i][1] = end;
}

console.log(fresh);

// remove duplicates from fresh
/** @type {string[]} */
const seenFresh = [];
let sum = 0;

fresh.forEach((range) => {
    if (!seenFresh.includes(`${range[0]}-${range[1]}`)) {
        console.log(`Seenfresh doesnt include ${range}, so lets push it`);
        seenFresh.push(`${range[0]}-${range[1]}`);
        sum += range[1] - range[0] + 1;
    }
});
console.log(seenFresh, sum);
