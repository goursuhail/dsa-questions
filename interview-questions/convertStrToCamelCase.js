const str = "secret_key_one";

// output - secretKeyOne

function fn(str) {
    const newStr = str.split("_")
    return newStr.map((word, index) => {
        return index === 0 ? word : word.charAt(0).toUpperCase() + word.slice(1)
    }).join("")
}
console.log(fn(str))