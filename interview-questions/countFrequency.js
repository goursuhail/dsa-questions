const input = "hello";

// description - count the char frequency and sort according to the the count values
// output - { l: 2, h: 1, e: 1, o: 1 }

function countFrequency(str) {
    const charFreq = {};
    for (let val of str) {
        charFreq[val] = (charFreq[val] || 0) + 1
    }
    const charFreqArr = Object.entries(charFreq);
    charFreqArr.sort((a, b) => b[1] - a[1])
     return Object.fromEntries(charFreqArr)
}
console.log(countFrequency(input))