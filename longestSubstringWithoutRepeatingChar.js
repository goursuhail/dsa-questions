const s = "abcabcbb"
// Output: 3
// Explanation: The answer is "abc", with the length of 3.
// leetcode - https://leetcode.com/problems/longest-substring-without-repeating-characters/description/

function longestSubstringWithoutRepeatingChar(str) {
    let maxLength = 0;
    let maxStart = 0;
    let charMap = new Map();
    let startIndex = 0;
    for (let i=0; i<str.length; i++) {
        const val = str[i];
        if (charMap.has(val) && charMap.get(val) >= startIndex) {
            startIndex = charMap.get(val) + 1;
        }
        charMap.set(val, i);
        if (i - startIndex + 1 > maxLength) {
            maxLength = i - startIndex + 1;
            maxStart = startIndex
        }
    }
    return {
        str: maxLength > 0 ? str.slice(maxStart, maxStart + maxLength) : "Not found",
        maxLength
    }
} 
console.log(longestSubstringWithoutRepeatingChar(s))
