const arr = [2, 3, 4, 5];
const n = 5;

// output - 1

function findMissingNum(arr, num) {
    const totalSum = (n * (n + 1)) / 2;
    const arrSum = arr.reduce((acc, val) => acc + val, 0)
    return totalSum - arrSum
    
}
console.log(findMissingNum(arr, n))