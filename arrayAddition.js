// Input: [4, 6, 23, 10, 1, 3]
// Output: "true"
// because 4 + 6 + 10 + 3 = 23

// Input: [5, 7, 16, 1, 2]
// Output: "false"

/*
Problem Statement (Array Addition I):
Given an array of numbers, return "true" if any combination of the numbers (excluding the largest number) 
can be added up to exactly equal the largest number in the array. Otherwise, return "false".
 */

const arr = [4, 6, 23, 10, 1, 3];

function arrayAddition(arr) {
    const largestNum = Math.max(...arr);
    const numbers = arr.filter((num) => num !== largestNum);
    const combinations = [];
    const combine = (start, current) => {
        combinations.push(current);
        for (let i=start; i<numbers.length; i++){
            combine(i+1, current.concat(numbers[i]))
        }
    }
    combine(0, [])
    for (let combo of  combinations) {
        const sum = combo.reduce((sum, num) => sum + num, 0)
        if (sum == largestNum) {
            return true;
        }
    }
    return false
}
console.log(arrayAddition(arr))
