
const inputString = "the quick brown fox jumps over the lazy dog";

// Output:
// The Quick Brown Fox Jumps Over The Lazy Dog

function titleCase(str) {
    const strArr = str.split(" ");
    return strArr.map((word) => {
        return word.charAt(0).toUpperCase() + word.slice(1)
    }).join(" ")
    
}
console.log(titleCase(inputString))