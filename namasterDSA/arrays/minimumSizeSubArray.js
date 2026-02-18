// brute force approach
const target = 7
const nums = [2,3,1,2,4,3]
//Output: 2
// https://leetcode.com/problems/minimum-size-subarray-sum/?envType=study-plan-v2&envId=top-interview-150

function minSubArrayLen(nums, target) {
   let minWindowSize = Infinity;
   
   for (let i=0; i<nums.length; i++) {
       let currentSum = 0;
       for (let j=i; j<nums.length; j++) {
           currentSum += nums[j];
           if (currentSum >= target) {
               let currentWindow = j - i + 1
               minWindowSize = Math.min(currentWindow, minWindowSize)
               break;
           }
       }
   }
   return minWindowSize == Infinity ? 0 : minWindowSize
}
console.log(fn(nums, target))


// optimal approach - sliding window
function fn(target, nums) {
    let minLenWindowSize = Infinity;
    let currentSum = 0;

    let low = 0, high = 0;
    while (high < nums.length) {
        currentSum += nums[high];
        high++;

        while (currentSum >= target) {
            const currentWindowSize = high - low;
            minLenWindowSize = Math.min(minLenWindowSize, currentWindowSize);
            currentSum -= nums[low];
            low++;
        }
    }
    return minLenWindowSize == Infinity ? 0 : minLenWindowSize;
};