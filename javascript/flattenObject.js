const obj = { a: 1, b: { c: 2, d: { e: 3 } } };
// output: { a: 1, 'b.c': 2, 'b.d.e': 3 }

function flattenObj(obj, prefix ="", result = {}) {
    for (let key in obj) {
     const value = obj[key];
     let newKey = prefix ? `${prefix}.${key}` : key;
     if (typeof value === 'object' && value !== null) {
         fn(value, newKey, result)
     } else {
          result[newKey] = value
     }
    }
    return result
}
console.log(flattenObj(obj))