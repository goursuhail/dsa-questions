const arr = [10, 20, 30]
const element = 20;

// output = 1

function findTargetIndex(arr, element) {
    let result = -1;
    for (let idx in arr) {
       if (arr[idx] == element) {
           result = idx
       }
    }
    return result
}
console.log(findTargetIndex(arr, element))