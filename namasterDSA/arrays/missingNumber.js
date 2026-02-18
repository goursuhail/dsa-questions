const nums = [3, 0, 1];
// output - 2

function missingNumber(nums) { 
    const n = nums.length;
    const expectedSum = n * (n + 1) / 2
    const actualSum = nums.reduce((acc, val) => acc + val, 0)
    return expectedSum - actualSum
}
console.log(missingNumber(nums))


// Explanation: XOR approach

function missingNumber(nums) { 
    const n = nums.length;
    let xor = 0
    
    for (let i=0; i<=n; i++) {
        xor ^= i
    }
    for (let num of nums) {
        xor ^= num
    }
    return xor
}
console.log(missingNumber(nums))