const input = "hello";

function countVowelsAndConstant(str) {
    let vowelsCount = 0;
    let constantCount = 0;
    const vowels = ['a', 'e', 'i', 'o', 'u'];
    for (let char of str) {
        if (vowels.includes(char)) {
            vowelsCount++;
        } else {
            constantCount++;
        }
    }
    return {
        vowelsCount, constantCount
    }
}
console.log(countVowelsAndConstant(input))