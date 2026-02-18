const arr = [10, 25, 30, 45, 50]
const target = 30

// output - 2

function linearSearch(arr, target) {
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] === target) {
        return i; // target found
      }
    }
    return -1; // target not found
  }
  