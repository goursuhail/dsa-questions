const s = "a1b2"
// Output: ["a1b2","a1B2","A1b2","A1B2"]

function letterCasePermutation(str) {
    const result = [];
    const backtracking = (start, current) => {
        if (current.length === str.length) {
            result.push(current)
            return
        }
        const char = str[start];
        if (/[a-zA-Z]/.test(char)) {
            backtracking(start+1, current + char.toLowerCase())
            backtracking(start+1, current + char.toUpperCase())
        } else {
            backtracking(start+1, current+=char)
        }
    }
    backtracking(0, "")
    return result;
}
console.log(letterCasePermutation(s))