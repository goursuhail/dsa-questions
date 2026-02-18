const input = "aaabbbccc";
// output  a3b3c3

function compressString(str) {
    let counter = 1
    let currentChar = str[0];
    let result = "";
    for (let i=1; i<=str.length; i++) {
        if (str[i] == currentChar) {
            counter++;
        } else {
            result += currentChar + counter;
            counter = 1
            currentChar = str[i]
        }
    }
    return result
}
console.log(compressString(input))