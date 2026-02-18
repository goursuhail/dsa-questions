const arr = [1,2,3,4,5]

/* 
[
  { arrFormat: [ 1, 2, 3, 4, 5 ], sum: 40 },
  { arrFormat: [ 2, 3, 4, 5, 1 ], sum: 30 },
  { arrFormat: [ 3, 4, 5, 1, 2 ], sum: 25 },
  { arrFormat: [ 4, 5, 1, 2, 3 ], sum: 25 },
  { arrFormat: [ 5, 1, 2, 3, 4 ], sum: 30 }
]
*/

function fn(arr) {
    const result = [];
    for (let i=0; i<arr.length; i++) {
        const sum = arr.reduce((acc, val, idx) => acc + val * idx, 0)
        result.push({
            arrFormat: [...arr],
            sum: sum
        })
        const popElement = arr.shift()
        arr.push(popElement)
    }
    return result
    
}
console.log(fn(arr))


// optimized approach using the modulo rotation

function fn(arr) {
    const result = [];
    const n = arr.length
    for (let i=0; i<n; i++) {
       const rotated = Array.from({ length: n }, (_, j) => arr[(i + j) % n]);
        const sum = rotated.reduce((acc, val, idx) => acc + val * idx, 0);
        result.push({
            arrFormat: rotated,
            sum: sum
        });
    }
    return result
    
}
console.log(fn(arr))