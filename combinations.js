const n = 4 
const k = 2
// Output: [[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]]
// leetcode- https://leetcode.com/problems/combinations/description/

function combinations(n, k) {
    const result = [];
    const backtracking = (start, current) => {
        if (current.length === k) {
            result.push([...current]);
            return;
        }
        for(let i=start; i<=n; i++){
            current.push(i);
            backtracking(i+1, current)
            current.pop()
        }
    }
    backtracking(1, [])
    return result;
}
console.log(combinations(n, k))