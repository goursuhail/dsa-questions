const obj = {
    a: 1,
    b: 2,
    c: {
        d: {
            e: 1
        },
    }
};


function fn(obj){
    const arr = [];
    for(let key in obj) {
        arr.push(key)
        if (typeof obj[key] === 'object') {
            arr.push(...fn(obj[key]))
        }
    }
    return arr
}
console.log(fn(obj))

// output - [ 'a', 'b', 'c', 'd', 'e' ]