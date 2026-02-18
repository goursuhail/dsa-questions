const numbersArray = [3, 10, 6, 1, 9, 15, 4];

// output - 14 explaination max number is 15 and min number is 1 then largest diff is 14

function largestDifference(arr) {
    let max=arr[0];
    let min=arr[0];
    
    for (let i=0; i<arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i]
        } else if (arr[i] < min) {
            min = arr[i]
        }
    }
    return {
        diff: max - min
    }
}
console.log(largestDifference(numbersArray))