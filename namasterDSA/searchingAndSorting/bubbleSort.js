const arr = [5, 2, 9, 1, 5, 6]

// Algorithem (sort the element either in ascending or decending order) - 
// 1. (n-1) traversing
// 2. compare adjacent element
// 3. while doing ascending sorting then swap the elements


// output - [1, 2, 5, 5, 6, 9]


function bubbleSort(arr) {
    // (n-1) traversing
    const n = arr.length;
    for (let i=0; i<n-1; i++) {
        for (let j=0; j<n-i-1; j++) {
            if (arr[j] > arr[j+1]) {
                let temp = arr[j];
                arr[j] = arr[j+1];
                arr[j+1] = temp;
            }
        }
    }
    return arr;
}
console.log(bubbleSort(arr))