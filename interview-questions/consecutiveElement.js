const input = [1, 2, 2, 3, 3, 3, 6,6,6,6,3,3];

// output - 6
function consecutiveElement(arr) {
    let element = arr[0];
    let maxCounter = 1;
    let counter = 1;
    for (let i=1; i<arr.length; i++) {
        if (arr[i] == arr[i-1]) {
            counter += 1
        } else {
           counter = 1
        }
        
        if (counter > maxCounter) {
            element = arr[i]
            maxCounter = counter
        }
    }
    return element
    
}
console.log(consecutiveElement(input))