const num = 1234;
// question - reverse this number without converting to the string
// output - true

function reverseNumber(num) {
    let reversed = 0
    while (num > 0) {
        let digit = num % 10;
        reversed = reversed * 10 + digit;
        num = Math.floor(num / 10);
    }
    return reversed;
} 
console.log(reverseNumber(num))
