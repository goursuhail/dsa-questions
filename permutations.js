const nums = [1,2,3]
// Output: [[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]
// calculate permutation formula - 3! = 6 (3*2*1)

function permutations(arr) {
    const result  = [];
    const used = Array(arr.length).fill(false) // consider that we have three seat, how much arrangements we have 
    const backtracking = (current) => {
        if (current.length === arr.length) {
            result.push([...current])
            return;
        }
        for (let i=0; i<arr.length; i++){
            if (used[i]) continue;
            used[i] = true
            current.push(arr[i]);
            backtracking(current)
            current.pop();
            used[i] = false;
        }
    }
    backtracking([])
    return result;
}
console.log(permutations(nums))