const arr = [1, 2];
//output -  [], [1], [2], [1,2]

function fn(arr) {
    const result = [[]];
    const backtracking = (start, current) => {
        for(let i=start; i<arr.length; i++) {
            const newSubset = current.concat(arr[i])
            result.push(newSubset)
            backtracking(i+1, newSubset)
        }
    }
    backtracking(0, [])
    return result
}
console.log(fn(arr))



