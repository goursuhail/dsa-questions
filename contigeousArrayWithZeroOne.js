const nums = [0,1,1,1,1,1,0,0,0];
// Output: 6
// Explanation: [1,1,1,0,0,0] is the longest contiguous subarray with equal number of 0 and 1.

function longestContigeousArray(arr) {
    const n = arr.length;
    let sum = 0;
    let map = new Map();
    let maxLength = 0
    let startIndex = -1
    for (let i=0; i<n; i++) {
        const val = arr[i] === 0 ? -1 : 1;
        sum += val;
        if (sum === 0) {
            maxLength = i + 1;
            startIndex = 0;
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
    if (maxLength > 0) {
        return arr.slice(startIndex, startIndex + maxLength)
    }
    return 'Not Found'
}
console.log(longestContigeousArray(nums))
