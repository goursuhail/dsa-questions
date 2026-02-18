const input = "suhail";

// output - liahus

function reverseStr(str) {
    let reverseStr = "";
    for (let i=str.length-1; i>=0; i--) {
        reverseStr += str[i]
    }
    return reverseStr;
    
}
console.log(checkPalindrome(input))