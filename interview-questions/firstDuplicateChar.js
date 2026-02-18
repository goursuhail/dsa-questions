const input = "swiss";

// output - s

function firstDuplicateChar(str) {
    const seen = new Set();
    for (let char of str) {
        if (seen.has(char)) {
            return char
        }
        seen.add(char)
    }
    return -1
}
console.log(firstDuplicateChar(input))