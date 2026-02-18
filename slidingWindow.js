/*
Problem Statement: Maximum Sum of Subarray of Size k
Given an array of integers and a positive integer k (window size), write a function to find the maximum sum of any contiguous subarray of size k.
The subarrays of size 4 are:

[3, 8, 2, 5] → sum = 18

[8, 2, 5, 7] → sum = 22

[2, 5, 7, 6] → sum = 20

[5, 7, 6, 12] → sum = 30 ✅

The maximum sum is 30.
*/

const arr = [3,8,2,5,7,6,12]
const w = 4; // window
// find the max number after addding the window element

// output - 30

function fn(arr, w) {
    const n = arr.length
    let totalCurrent = 0;
    let max = 0
    for (let i=0; i<w; i++){
        totalCurrent += arr[i];
    }
    max = totalCurrent
    for (let i=1; i<=n-w; i++) {
        totalCurrent = totalCurrent - arr[i-1] + arr[i+w-1]
        if (totalCurrent > max) {
            max = totalCurrent;
        }
    }
    return max;
}
console.log(fn(arr, w))