/*
Find First and Last Position of Element in Sorted Array
Medium
Topics
premium lock icon
Companies
Given an array of integers nums sorted in non-decreasing order, find the starting and ending position of a given target value.

If target is not found in the array, return [-1, -1].

You must write an algorithm with O(log n) runtime complexity.
*/

// Given a sorted array arr[] with possibly duplicate elements, the task is to find indexes of the first and last occurrences of an element x in the given array. 


const nums = [5,7,7,8,8,10]
const target = 8
// Output: [3,4]
// this is brute force approach, it's is linear search
function searchRange(arr, target) {
    let first=-1, last=-1
    for (let i=0; i<nums.length; i++) {
        if (arr[i] === target) {
            if (first === -1) first = i
            last = i
        }
        
    }
    return [first, last]
}
console.log(searchRange(nums, target))


// this is optimised approach using the binary search
function searchRange(arr, target) {
    const binarySearch = (findFirst) => {
        let low=0, high=arr.length, result = -1;
        while (low <=high) {
            const mid = Math.floor((low + high) / 2);
            if (arr[mid] == target) {
                result = mid;
                if (findFirst) {
                    high = mid -1
                } else {
                    low = mid + 1
                }
            }
            else if (arr[mid] < target) low = mid + 1;
            else high = mid - 1;
        }
        return result
    }
    const first = binarySearch(true);
    const last = binarySearch(false);
    return [first, last]
 }
 console.log(searchRange(nums, target))