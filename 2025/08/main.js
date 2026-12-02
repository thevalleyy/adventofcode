import fs from "fs";

const input = fs.readFileSync("input.txt", "utf-8").trim().split("\n");

/** @type {Number[][]} */
const connections = [];

console.log(input);

input.forEach((item, index) => {
    let alreadyConnected = false;

    connections.forEach((connection) => {
        if (connection.includes(index)) {
            // index is already connected
            alreadyConnected = true;
        }
    });

    if (!alreadyConnected) {
        const coords = item.split(",");

        // compare distances
        let shortest = Infinity;
        let shortestIndex = -1;

        for (let i = 0; i < input.length; i++) {
            // don't try to connect a junction to itself
            if (index == i) continue;

            const coords1 = input[i].split(",");

            const distance = Math.sqrt(
                (+coords[0] - +coords1[0]) ** 2 +
                    (+coords[1] - +coords1[1]) ** 2 +
                    (+coords[2] - +coords1[2]) ** 2,
            );

            if (distance < shortest) {
                shortest = distance;
                shortestIndex = i;
            }
        }

        // index <-> shortestIndex.
        // check if shortestIndex is present in connections.
        let added = false;

        for (let i = 0; i < connections.length; i++) {
            const connection = connections[i];

            if (connection.includes(shortestIndex)) {
                // shortestIndex is already wired, so add index to that connection
                connections[i].push(index);
                added = true;
                break;
            }
        }

        if (!added) {
            // neither index nor shortestIndex are present in connections, start a new one
            connections.push([index, shortestIndex]);
        }

        console.log(index, shortestIndex, shortest);
    }

    console.log("Skipping " + index + " since it is already connected");
});

console.log(connections);
