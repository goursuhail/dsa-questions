const nums = [0, 1, 0, 3, 12];
// output - [1, 3, 12, 0, 0]

function moveZeroes(nums) {
    let writeIndex = 0;
    for (let i=0; i<nums.length; i++) {
        if (nums[i] != 0) {
            nums[writeIndex] = nums[i]
            writeIndex++
        }
    }
    while (writeIndex < nums.length) {
        nums[writeIndex] = 0;
        writeIndex++;
    }
    return nums
}
console.log(moveZeroes(nums))
