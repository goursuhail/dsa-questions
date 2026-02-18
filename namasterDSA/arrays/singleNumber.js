const nums = [4, 1, 2, 1, 2];
// output - 4

function singleNumber(nums) {
    let xor = 0;
    // note - xor properties
    // a ^ a = 0
    // a ^ 0 = 1
    for (let num of nums) {
        xor ^= num
    }
    return xor
}
console.log(singleNumber(nums))