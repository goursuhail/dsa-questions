const a = "a,b$c"
// output - c,b$a

function fn(str) {
    const arr = str.split("");
    let left = 0, right = arr.length - 1;
    while (left < right) {
        // Move forward, if left is not alphabhet
        if (!/[a-zA-Z]/.test(arr[left])) {
            left++;
        } else if (!/[a-zA-Z]/.test(arr[right])) {
            right--;
        } else {
            let temp = arr[left];
            arr[left] = arr[right]
            arr[right] = temp
            left++;
            right--;
        }
    }
    return arr.join("")
}
console.log(fn(a))