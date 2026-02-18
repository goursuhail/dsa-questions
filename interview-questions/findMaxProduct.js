const arr = [3, 5, 1, 7];

// output - 35 because max1 is 7 and max2 is 5

function findMaxProduct(arr) {
    let max1 = -Infinity
    let max2 = -Infinity
    for (let val of arr) {
        if (val > max1) {
            max2 = max1
            max1 = val
        }
    }
    return {
        max1, max2, product: max1 * max2
    }
}
console.log(findMaxProduct(arr))