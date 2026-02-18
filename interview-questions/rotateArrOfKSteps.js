const arr = [1, 2, 3, 4];
const k = 2;

// [ 3, 4, 1, 2 ]

function rotateArrOfKSteps(arr, k) {
    // ensure that k steps is within the length
    const n = arr.length
    const rotations = k % n;
    // Slice the array into two parts: end and beginning, and then concatenate them
    return arr.slice(n - rotations).concat(arr.slice(0, n-rotations))
}
console.log(rotateArrOfKSteps(arr, k))