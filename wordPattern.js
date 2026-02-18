function wordPattern(pattern, s) {
    const words = s.split(" ");
    if (words.length != pattern.length) return false;
    const charToWord = {};
    const wordToChar = {};
    for (let i=0; i<pattern.length; i++) {
        const c = pattern[i];
        const w = words[i];

        if (charToWord[c] && charToWord[c] != w) return false;
        if (wordToChar[w] && wordToChar[w] != c) return false;

        charToWord[c] = w;
        wordToChar[w] = c;
    }
    return true;
};


// https://leetcode.com/problems/word-pattern/?envType=study-plan-v2&envId=top-interview-150
// "Input: pattern = "abba", s = "dog cat cat dog"
// Output: true

console.log(wordPattern("abba", "dog cat cat dog"))
console.log(wordPattern("abba", "dog cat cat fish"))
console.log(wordPattern("aaaa", "dog cat cat dog"))
console.log(wordPattern("abba", "dog dog dog dog"))