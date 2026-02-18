const arr = [1, 2, 3, 4, 5]

function fn(arr) {
    if (arr.length == 1) {
        return arr[0]
    }
    return arr[0] + fn(arr.slice(1))
}
console.log(fn(arr))
// output - 15