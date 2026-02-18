const nums = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4];

// output - { arr: [ 0, 1, 2, 3, 4 ], length: 5 }

function removeDuplicate(nums) {
    if (nums.length === 0) return false
    let writeIndex = 1;
    for (let i=1; i<nums.length; i++) {
        if (nums[i] !== nums[i-1]) {
            nums[writeIndex] = nums[i]
            writeIndex++;
        }
    }
    return {
        arr: nums.slice(0, writeIndex),
        length: writeIndex
    }
}
console.log(removeDuplicate(nums))