const arr = [1, 3, 5];
//output - [1,2,3,4,5]

// Problem - Fill the missing elements to the given array.

function missingElement(arr) {
    const num = arr[arr.length - 1];
    for (let i=0; i<num; i++){
        if (arr[i] != i+1) {
            arr[i] = i+1
        }
    }
    return arr
}
console.log(missingElement(arr))