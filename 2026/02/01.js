import fs from "fs";

const input = fs.readFileSync("input.txt", "utf-8").trim().split("");
const order = "roygbv";

let distance = 0;
let currentPos = 0;

for (let i = 0; i < input.length; i++) {
    const newWaypoint = input[i];
    const currentWaypoint = order[currentPos];

    // traverse the whole order to get to the same waypoint
    if (currentWaypoint == newWaypoint) distance += order.length;

    const travelled =
        (order.indexOf(newWaypoint) - currentPos + order.length) % order.length;
    currentPos = (currentPos + travelled) % order.length;
    distance += travelled;
}

console.log(input, distance);
