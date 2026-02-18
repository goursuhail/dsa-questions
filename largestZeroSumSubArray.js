const arr = [15, -2, 2, -8, 1, 7, 10];
// Output: 5
// Explanation: The longest subarray with sum equals to 0 is [-2, 2, -8, 1, 7].

function largestZeroSumSubarray(arr) {
    let sum = 0;
    let maxLength = 0;
    let map = new Map();
    let startIndex = -1;
    for (let i=0; i<arr.length; i++) {
        sum += arr[i];
        if (sum === 0) {
            maxLength = i+1;
            startIndex = 0
        }
        if (map.has(sum)) {
            if (i - map.get(sum) > maxLength) {
                maxLength = i - map.get(sum);
                startIndex = map.get(sum) + 1
            }
        } else {
            map.set(sum, i)
        }
    }
    return {
        subArr: maxLength > 0 ? arr.slice(startIndex, startIndex + maxLength) : 'Not found',
        maxLength
    }
}
console.log(largestZeroSumSubarray(arr));
