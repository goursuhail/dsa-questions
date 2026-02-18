const nums = [-1,0,1,2,-1,-4]
// Output: [[-1,-1,2],[-1,0,1]]

function threeSum(nums) {
const n = nums.length;
const result = [];
nums.sort((a, b) => a -b )


for (let i=0; i<n; i++) {
    let j=i+1, k=n-1
    if (i > 0 && nums[i] === nums[i-1]) {
        continue;
    }
    while (j < k) {
        const sum = nums[i] + nums[j] + nums[k];
        if (sum < 0) j++;
        if (sum > 0) k--;
        if (sum == 0) {
            const subset = [nums[i], nums[j], nums[k]];
            result.push(subset)
            j++;
            k--;
            while (j < k && nums[j] == nums[j-1]) {
                j++;
            }
        }
    }
    }
    return result
}
console.log(threeSum(nums))