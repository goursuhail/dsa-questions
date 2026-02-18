const arr =  [0,1,0,3,12]
//Output: [1,3,12,0,0]

function fn(arr) {
    let insertPos = 0;
    for (let i=0; i<arr.length; i++) {
        if (arr[i]) {
            arr[insertPos] = arr[i]
            insertPos++;
        }
    }
    while (insertPos < arr.length) {
        arr[insertPos] = 0
        insertPos++;
    }
    return arr;
}
console.log(fn(arr))
