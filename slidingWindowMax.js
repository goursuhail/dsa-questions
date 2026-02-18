// brute force approach

/*
You are given an array of integers nums, there is a sliding window of size k which is moving from the very left of the array to the very right.
 You can only see the k numbers in the window. Each time the sliding window moves right by one position.

Return the max sliding window.

 

Example 1:

Input: nums = [1,3,-1,-3,5,3,6,7], k = 3
Output: [3,3,5,5,6,7]
Explanation: 
Window position                Max
---------------               -----
[1  3  -1] -3  5  3  6  7       3
 1 [3  -1  -3] 5  3  6  7       3
 1  3 [-1  -3  5] 3  6  7       5
 1  3  -1 [-3  5  3] 6  7       5
 1  3  -1  -3 [5  3  6] 7       6
*/

const nums = [1,3,-1,-3,5,3,6,7]
const k = 3
// Output: [3,3,5,5,6,7]


function fn(nums, k) {
    const n = nums.length
    const result = [];
    for (let i=0; i<=n-k; i++){
        let max = nums[i]
        for (let j=i; j<i+k; j++) {
            if (nums[j] > max) {
                max = nums[j]
            }
        }
        result.push(max)
    }
 return result
}
console.log(fn(nums, k))