import fs from "fs";

const input = fs.readFileSync("input.txt", "utf-8").trim().split("\n");

/** @type {number []} */
let args = [];
let mode = "";
let sum = 0;

for (let i = 0; i < input[0].length; i++) {
    let currentNumber = "";

    if (!mode) {
        mode = input[input.length - 1][i];
        console.log("No input, setting it to " + mode + " at pos " + i);
    }

    for (let j = 0; j < input.length - 1; j++) {
        const char = input[j][i].trim();
        currentNumber += char;
    }

    if (currentNumber) {
        // there is still a number left to add/multiply
        console.log("Adding " + currentNumber + " to args");
        args.push(+currentNumber);
    }

    if (!currentNumber || i == input[0].length - 1) {
        // we have all the args, calculate the result and sum it
        let partial = mode == "*" ? 1 : 0;

        args.forEach((num) => {
            if (mode == "*") partial *= num;
            else partial += num;
        });

        console.log(args, mode);
        console.log("Added " + partial + " to sum.");
        sum += partial;

        // reset
        args = [];
        mode = "";
    }
}

console.log(input);
console.log(sum);
