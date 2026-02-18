const str = 'pwwkew';

// output - wke

function longestSubStr(str) {
    const charMap = new Map()
    let startIndex = 0;
    let maxLength = 0
    let substr = ""
    for (let i=0; i<str.length; i++) {
        const val = str[i];
        if (charMap.has(val) && charMap.get(val) >= startIndex){
            startIndex = charMap.get(val) + 1;
        }
        charMap.set(val, i)
        // maxLength = Math.max(maxLength, i - startIndex + 1)
        if (i - startIndex + 1 > maxLength) {
            maxLength = i - startIndex + 1
            substr = str.slice(startIndex, i+1)
        }
    }
    return substr
}
console.log(longestSubStr(str))