const nums = [3, 2, 2, 3];
const val = 3;


// output -  { arr: [ 2, 2 ], length: 2 }

function removeTargetValue(arr, val) {
    let writeIndex = 0;
    for (let i=0; i<arr.length; i++) {
        if (arr[i] !== val) {
            arr[writeIndex] = arr[i]
            writeIndex++;
        }
    }
    return {
        arr: arr.slice(0, writeIndex),
        length: writeIndex
    }
}
console.log(removeTargetValue(nums, val));