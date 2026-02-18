const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// output - [
//   [ 1, 2 ], [ 2, 3 ],
//   [ 3, 4 ], [ 4, 5 ],
//   [ 5, 6 ], [ 6, 7 ],
//   [ 7, 8 ], [ 8, 9 ]
// ]

function slidingWindowChunks(arr) {
    const result = [];
    const size = 2;
    for (let i=0; i<=arr.length-size; i++) {
        result.push(arr.slice(i, i+size));
    }
    return result

}
console.log(chunkArray(arr))