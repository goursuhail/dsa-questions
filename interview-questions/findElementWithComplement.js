const arr = [1, 2, 4, 1, 5];
const sum = 7;

// output - [ 2, 5 ]

function findElements(arr, sum) {
    const track = {};
    for (let val of arr) {
        const complement = sum - val;
        if (track[complement]) {
            return [complement, val]
        } 
        track[val] = true
    }
    return []
}
console.log(findElements(arr, sum))