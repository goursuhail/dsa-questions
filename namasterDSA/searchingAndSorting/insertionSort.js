const arr = [5, 2, 9, 1, 5, 6]

// Algorithm (sort the element in ascending order) -
// 1. Traverse through 1 to n elements
// 2. Compare the current element with previous elements
// 3. Shift all the previous elements which are greater than current element to one position ahead
// 4. Insert the current element at its correct position

// output - [1, 2, 5, 5, 6, 9]

function insertionSort(arr) {
    const n = arr.length;
    for (let i=1; i<n; i++) {
        let currVal = arr[i];
        let prevIdx = i-1;
        while (prevIdx >= 0 && arr[prevIdx] > currVal) {
            arr[prevIdx+1] = arr[prevIdx];
            prevIdx--;
        }
        arr[prevIdx+1] = currVal
    }
    return arr
}
console.log(insertionSort(arr))

