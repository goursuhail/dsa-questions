// Input:
// arr = [2, 3, 1, 1, 4]

// Output:
// 2

// Explanation:
// Jump from index 0 → 1 (value 2 allows up to index 2),
// then from index 1 → 4.
// Total jumps = 2.

// Problem: Minimum Jumps to Reach the End of the Array

// You are given an array of non-negative integers arr[] of length n. Each element in the array represents the maximum number of steps you can jump forward from that position.

// Starting from index 0, determine the minimum number of jumps required to reach the last index of the array.

// If it is not possible to reach the end of the array, return -1.

// Constraints:

// You can only move forward.

// The value at each index denotes the maximum jump length from that index.

// The array may contain zeros, which means you cannot move forward from that position.

const arr = [2, 3, 1, 1, 4]

function fn(arr) {
 const n = arr.length;
 if (n <= 1) return 0;
 if (arr[0] == 0) return -1;
 
 let maxReach = arr[0];
 let steps = arr[0];
 let jumps = 1;
 
 for (let i=1; i<n; i++) {
   if (i === n -1) return jumps;
   maxReach = Math.max(maxReach, i + arr[i])
   steps--;
   if (steps == 0) {
     jumps++;
     if (i >= maxReach) return -1
     steps = maxReach - i
   }
 }
}
console.log(fn(arr))


