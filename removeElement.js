const nums = [3,2,2,3]
const val = 3
// Output: 2, nums = [2,2,_,_]
// Explanation: Your function should return k = 2, with the first two elements of nums being 2.
// It does not matter what you leave beyond the returned k (hence they are underscores).
// leetcode - https://leetcode.com/problems/remove-element/description/

function removeElement(arr, val) {
    let k = 0;
    for (let i=0; i<arr.length; i++) {
        if (arr[i] !== val) {
            arr[k] = arr[i];
            k++;
        }
    }
    for (let i=k; i<arr.length; i++) {
        arr[i] = "_"
    }
    return {
        k,
        arr
    }
}
console.log(removeElement(nums, val))