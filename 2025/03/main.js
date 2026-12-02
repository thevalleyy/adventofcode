import fs from "fs";

const input = fs.readFileSync("input.txt", "utf-8").trim().split("\n");
/** @type {number[][]} */
const choice = [];
/** @type {number[][]} */
const joltConfig = [];

for (let i = 0; i < input.length; i++) {
    const battery = input[i];
    choice[i] = [];
    joltConfig[i] = [];
    let currentIndex = -1; // track the current index, since jolts are from left to right

    for (let j = 0; j < 12; j++) {
        let largest = 0;

        // search for the largest digit from 0 to length - 12
        for (let k = currentIndex + 1; k < battery.length - (11 - j); k++) {
            const jolt = +battery[k];

            if (jolt > largest) {
                largest = jolt;
                currentIndex = k;
            }
        }

        // we know that largest (at currentIndex) is our optimal choice
        choice[i][j] = currentIndex;
        joltConfig[i][j] = +battery[currentIndex];
    }
}

let sum = 0;

joltConfig.forEach((config) => {
    let partial = "";

    config.forEach((jolt) => {
        partial += jolt.toString();
    });

    console.log(joltConfig.indexOf(config) + ". battery: " + partial);
    sum += +partial;
});

console.log(sum);
