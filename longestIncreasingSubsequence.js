const nums = [10,9,2,5,3,7,101,18]
// Output: 4
// Explanation: The longest increasing subsequence is [2,3,7,101], therefore the length is 4.

function longestIncreasingSubsequence(arr) {
    const dp = Array(arr.length).fill(1)
    for (let i=1; i<arr.length; i++) {
        for (let j=0; j<i; j++) {
            if (arr[i] > arr[j] && dp[i] < dp[j] + 1) {
                dp[i] = dp[j] + 1
            }
        }
    }
    return Math.max(...dp)
}
console.log(longestIncreasingSubsequence(nums))


// another approach using binary search
function longestIncreasingSubsequenceBinarySearch(arr) {
    const tails = []
    for (let num of arr) {
        let left = 0, right = tails.length
        while (left < right) {
            const mid = Math.floor((left + right) / 2)
            if (tails[mid] < num) {
                left = mid + 1
            } else {
                right = mid
            }
        }
        if (left === tails.length) {
            tails.push(num)
        } else {
            tails[left] = num
        }
    }
    return tails.length
}

/*
For every number num:
For every number num:

If num is greater than last element in tails, append it.

Else, use binary search to replace the first element ≥ num.

This doesn't build the subsequence itself,
but tails.length gives the LIS length.
If num is greater than last element in tails, append it.

Else, use binary search to replace the first element ≥ num.

This doesn't build the subsequence itself,
but tails.length gives the LIS length. 
*/