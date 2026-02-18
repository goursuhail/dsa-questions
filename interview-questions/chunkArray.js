const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// output - [ [ 1, 2 ], [ 3, 4 ], [ 5, 6 ], [ 7, 8 ], [9 ]

function chunkArray(arr) {
    const result = [];
    const chunkSize = 2;
    for (let i=0; i<arr.length; i+=chunkSize) {
        result.push(arr.slice(i, i+chunkSize))
    }
    return result
}
console.log(chunkArray(arr))

function fn(arr) {
    const chunkSize = 2;
    const result = [];
    
    for (let i = 0; i < arr.length; i += chunkSize) {
      result.push(arr.slice(i, i + chunkSize));
    }
    
    return result;
  }
  