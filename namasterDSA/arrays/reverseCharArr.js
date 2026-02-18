const s = ["h", "e", "l", "l", "o"];
// output - ["o", "l", "l", "e", "h"]

function reverseStr(s) {
    let left = 0;
    let right = s.length - 1;
    while (left < right) {
        let temp = s[left]
        s[left] = s[right];
        s[right] = temp;
        left++;
        right--;
    }
    return s
}
console.log(reverseStr(s))