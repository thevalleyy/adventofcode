import fs from "fs";

const input = fs.readFileSync("input.txt", "utf-8").trim().split(",");
/** @type {Record<string, number[]>} */
const divisors = {};
/** @type {number[]} */
const invalid = [];

input.forEach((range) => {
    const start = +range.split("-")[0];
    const end = +range.split("-")[1];

    console.log(start, end);

    for (let i = start; i <= end; i++) {
        if (invalid.includes(i)) continue; // i has already been flagged invalid

        const len = i.toString().length;

        // get all possible divisors of len
        if (!divisors[len]) {
            divisors[len] = [];

            for (let j = 1; j < len; j++) {
                if (len % j == 0) divisors[len].push(j);
            }
        }

        // console.log("Divisors of len " + len + ": " + divisors[len]);

        let isValid;

        divisors[len].forEach((divisor) => {
            isValid = false;
            const subLen = divisor; // get the length of every subsegment of i

            let lastSegment = "";

            for (let k = 0; k < len / divisor; k++) {
                // console.log(
                //     `comparing ${i} subsegment ${k * subLen} - ${(k + 1) * subLen}: ${i
                //         .toString()
                //         .substring(k * subLen, (k + 1) * subLen)}`,
                // );
                const currentSegment = i
                    .toString()
                    .substring(k * subLen, (k + 1) * subLen);

                if (!lastSegment) lastSegment = currentSegment;
                else {
                    // we are ready to compare two segments
                    if (lastSegment != currentSegment) {
                        // at least two segments differ, we dont need to compare further
                        // console.log(
                        //     "skipping " + i,
                        //     lastSegment,
                        //     currentSegment,
                        // );

                        isValid = true;
                        break;
                    }
                }
            }

            if (!isValid && !invalid.includes(i)) {
                // if we reach this point, i includes divisor copies of the same subsegment -> invalid
                invalid.push(i);
                console.log("Found invalid id: " + i);
            }
        });
    }
});

let sum = 0;
invalid.map((n) => {
    sum += n;
});

console.log(invalid);
console.log(sum);
