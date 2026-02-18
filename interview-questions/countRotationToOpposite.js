const str = "aab";
// output - 2
function countRotationtToOpposite(str) {
    const reverseStr = str.split("").reverse().join("")
    let rotated = str;
    let rotationCount = 0;
    for (let i=0; i<str.length; i++) {
        if(rotated === reverseStr) {
            return rotationCount
        }
        rotated = rotated.slice(1) + rotated[0]
        rotationCount++;
    }
    return -1
}
console.log(countRotationtToOpposite(str))