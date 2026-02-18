const arr = [1, [2, [3]], 4]

// output - [ 1, 2, 3, 4 ]

function flattenArr(arr) {
    const result = [];
    for (let val of arr) {
        if (Array.isArray(val)) {
            result.push(...flattenArr(val))
        } else {
            result.push(val)
        }
    }
    return result
}
console.log(flattenArr(arr))