const arr = [2, 11, 7, 15];
const target = 9;

// output - [ 0, 2 ]
// find the indices for which the sum of the elements is equal to the target
// leetcode - https://leetcode.com/problems/two-sum/

function findIndices(arr, target) {
    const n = arr.length;
    const arrWithIndices = arr.map((value, idx) => ({value, idx}))
    arrWithIndices.sort((a, b) => a.value - b.value)
    let left = 0;
    let right = n-1;
    while (left < right) {
        const sum = arrWithIndices[left].value + arrWithIndices[right].value;
        if (sum < target) left++;
        if (sum > target) right--;
        if (sum === target) return [arrWithIndices[left].idx, arrWithIndices[right].idx]
    }
    return -1;
}
console.log(findIndices(arr, target))