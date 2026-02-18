const arr = [10, 4, 5, 1, 2, 3, 9];

// output - [1, 2,  3, 4, 5, 9, 10 ]

function sorting(arr) {
    let temp;
    for (let i=0; i<arr.length; i++) {
        for (let j=i+1; j<arr.length; j++) {
            if (arr[i] > arr[j]) {
                temp = arr[i];
                arr[i] = arr[j]
                arr[j] = temp
            }
        }
    }
    return arr
}
console.log(sorting(arr))