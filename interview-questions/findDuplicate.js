const arr = [1, 1, 2, 2, 3, 4, 5, 1, 2];

// output - [ 1, 2 ]

function findDuplicates(arr) {
    const tracking = {};
    const duplicate = [];
    for (let val of arr) {
        if (tracking[val]) {
            duplicate.push(val)
        } else {
            tracking[val] = true
        }
    }
    return [...new Set(duplicate)]
}
console.log(findDuplicates(arr))


// alternate approach

function fn(arr) {
    const output = [];
    const tracking = {};
    const added = {};
    for (let i=0; i<arr.length; i++) {
      const val = arr[i];
      if (tracking[val] && !added[val]) {
        output.push(val)
        added[val] = true;
      } else {
        tracking[val] = true
      }
    }
    return output
  }
  console.log(fn(arr))