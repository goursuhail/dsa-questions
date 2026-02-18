const arr = [5, 7, 8, 3, 9, 11, 19];
const element = 9;

// output - true

function binarySearch(arr, element) {
    let low = 0;
    let high = arr.length - 1;
    while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        if (arr[mid] == element) {
            return true
        } else if (arr[mid] < element) {
            low = mid + 1
        } else {
            high = mid - 1
        }
    }
    return false
}
console.log(binarySearch(arr, element))