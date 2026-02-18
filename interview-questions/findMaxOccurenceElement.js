const str = "helloworld";

// output = "l" because l has an highest occurence, which is 3

function maxOccurenceElement(str) {
    const charFreq = {};
    for (let char of str) {
        charFreq[char] = ( charFreq[char] || 0) + 1
    }
    let maxElement;
    let counter = 0;
    for (let [idx, val] of Object.entries(charFreq)) {
        if (val > counter) {
            maxElement =idx
            counter = val
        }
    }
    return maxElement
}
console.log(maxOccurenceElement(str))


