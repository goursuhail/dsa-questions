const arr = [24, 19, 4, 7, 30, 26, 76, 14];
const element = 25;

// output -  [ { diff: 1, number: 26 }, { diff: 1, number: 24 } ]

function closestNum(arr, element) {
    const leftClosest = {
        diff: Infinity,
        number: 0
    }
    const rightClosest = {
        diff: Infinity,
        number: 0
    }
    for (let i=0; i<arr.length; i++) {
        if ((element - arr[i]) > 0 && (element - arr[i]) < leftClosest.diff) {
            leftClosest['diff'] = element - arr[i]
             leftClosest['number'] = arr[i]
        }
         if ((arr[i] - element) > 0 && (arr[i] - element) < rightClosest.diff) {
            rightClosest['diff'] = arr[i] - element
             rightClosest['number'] = arr[i]
        }
    }
    return {
        leftClosest,
        rightClosest
    }
}
console.log(closestNum(arr, element))