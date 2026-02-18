const nums = [1,0,-1,0,-2,2]; 
const target = 0
// Output: [[-2,-1,1,2],[-2,0,0,2],[-1,0,0,1]]

function fourSum(nums, target) {
    const n = nums.length;
    const result = [];
    nums.sort((a, b) => a - b);
    for (let i=0; i<n; i++) {
        if (i > 0 && nums[i] == nums[i-1]) continue;
        for (let j=i+1; j<n;){
            let p=j+1, q=n-1;
            while (p < q) {
                const sum = nums[i] + nums[j] + nums[p] + nums[q];
                if (sum < target) p++;
                if (sum > target) q--;
                if (sum == target) {
                    const subset = [ nums[i], nums[j], nums[p], nums[q]];
                    result.push(subset);
                    p++;
                    q--;
                    while (p < q && nums[p] == nums[p-1]) p++;
                }
            }
            j++;
            while (j < n && nums[j] === nums[j-1]) j++;
        }
    }
    return result
}
console.log(fourSum(nums, target))