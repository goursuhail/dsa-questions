const nums = [1, 1, 0, 1, 1, 1]
// output - 3

function consecutiveOnes(nums) {
    let counter = 0;
    let maxLength = 0;
    for (let i=0; i<nums.length; i++) {
        if (nums[i] === 1) {
            counter += 1;
             if (counter > maxLength) {
                maxLength = counter
            }
        } else {
            counter = 0
        }
       
    }
    return maxLength
}
console.log(consecutiveOnes(nums))