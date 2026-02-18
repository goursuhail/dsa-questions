const input = ["a", "a", "b", "b", "c"];
const numbersArray = [1, 2, 2, 3, 4, 4, 5];
// output = a,b,c;

function uniqueElement(arr) {
    const tracking = {};
    const uniqueElement = []
    for (let char of arr) {
        if (!tracking[char]) {
            uniqueElement.push(char)
            tracking[char] = true
        } 
    }
    return uniqueElement.join(",")
}
console.log(uniqueElement(input))


// find unique element with the space complexity

const arr = [1,2,2,3,4];


function fn(arr) {
    let writeIndex = 1;
    for (let i=1; i<arr.length; i++) {
        if (arr[i] !== arr[i-1]) {
            arr[writeIndex] = arr[i]
            writeIndex++;
        }
    }
    arr.length = writeIndex
    return arr
}
console.log(fn(arr))