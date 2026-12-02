import fs from 'fs';
const input = fs.readFileSync('input.txt', 'utf8').trim().split('\n');

let current = 50;
let counter = 0;

input.forEach(instruction => {
    console.log("\n1. Current: " + current);
    console.log("Instruction: " + instruction);


    if (instruction.startsWith("L")) {
        current -= +instruction.substring(1);

        if (current < 0) {
            // we passed 0
            console.log("Passed 0 on left turn");
            counter += Math.floor(Math.abs(current + 1) / 100) + 1;

            // adjust for cases where we started at 0. The zero at the star was counted in the previous iteration.
            if ((current + +instruction.substring(1)) % 100 == 0) counter--;
        }
    } else {
        current += +instruction.substring(1);

        if (current > 100) {
            // we passed 0
            console.log("Passed 0 on right turn");
            counter += Math.floor((current - 1) / 100);
        }
    }
    
    current %= 100;   

    // maybe the value is negative, so wrap it.
    if (current < 0) current = 100 + current;
    if (!current) counter++;

    console.log("2. Current: " + current);
    console.log("Counter: " + counter);
});


console.log(counter);