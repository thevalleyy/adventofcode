import fs from "fs";

const input = fs.readFileSync("input.txt", "utf-8").trim().split("");
const order = "rvbgyo";

const amount = new Array(order.length).fill(0, 0, order.length);
let distance = 0;

input.forEach((element) => {
    amount[order.indexOf(element)]++;
    distance += order.length;
});

let delta = 1;
amount.forEach((waypoint) => {
    if (!waypoint) {
        delta++;
    } else {
        distance -= delta;
        delta = 1;
    }
});

// adjust for obi
if (amount[0]) distance++;

console.log(input, amount, distance);
