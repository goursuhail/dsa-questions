const arr = [-10, -4, -3, -50, 23, 90]

// output - { max1: 90, max2: 23, max3: -3 }

function findThreeMax(arr) {
    let max1 = -Infinity;
    let max2 = -Infinity;
    let max3 = -Infinity;
    
    for (let i=0; i<arr.length; i++) {
        // skip duplicates
        if (arr[i] === max1 || arr[i] === max2 || arr[i] === max3) {
            continue;
        }
        if (arr[i] > max1) {
            max3 = max2
            max2 = max1
            max1 = arr[i]
        } else if (arr[i] > max2) {
            max3 = max2
            max2 = arr[i]
        } else if (arr[i] > max3) {
            max3 = arr[i]
        }
    }
    return {
        max1, max2, max3
    }
}
console.log(findThreeMax(arr))