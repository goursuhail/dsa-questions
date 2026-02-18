const arr = [64, 25, 12, 22, 11];

// Algorithm (sort the element in ascending order) -
// 1. Traverse through all array elements
// 2. Find the minimum element in unsorted array
// 3. Swap the found minimum element with the first element of the unsorted array

// output - [11, 12, 22, 25, 64]

function selectionSort(arr) {
    const n = arr.length;
    for (let i=0; i<n-1; i++) {
        let smallestIdx = i;
        for (let j=i+1; j<n; j++) {
            if (arr[j] < arr[smallestIdx]) {
                smallestIdx = j;
            }
        }
        let temp = arr[i];
        arr[i] = arr[smallestIdx];
        arr[smallestIdx] = temp;
    }
    return arr;
}
console.log(selectionSort(arr))