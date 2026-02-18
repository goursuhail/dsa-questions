const input = "madam";

// output - true

function checkPalindrome(str) {
    const reverseStr = str.split("").reverse().join("");
    return reverseStr === str
}
console.log(checkPalindrome(input))