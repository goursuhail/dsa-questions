const data = "IsSuhailGour";
// output - is_suhail_gour

function fn(str) {
    let newStr = ""
    for (let i=0; i<str.length; i++) {
        if (str[i] == str[i].toUpperCase() && i != 0) {
            newStr += "_" + str[i].toLowerCase()
        } else {
            newStr += str[i].toLowerCase()
        }
        
    }
    return newStr
}
console.log(fn(data))