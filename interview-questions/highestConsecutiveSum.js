const arr = [1, 2, 2, 3, 3, 3, 6, 6, 6, 6, 3, 3, 25, 25];

// output - 50
function highestConsecutiveSum(arr) {
    let maxSum = 0;
    let currentSum = arr[0];
    for (let i=1; i<arr.length; i++) {
        if (arr[i] === arr[i-1]) {
            currentSum += arr[i]
        } else {
            maxSum = Math.max(maxSum, currentSum);
            currentSum = arr[i]
        }
    }
    maxSum = Math.max(maxSum, currentSum);
    return maxSum
}
console.log(highestConsecutiveSum(arr))
