const arr = [2,7,11,15];
const target = 9;

// output - [ 2, 7 ]

// solve the problem using the two pointer approach
function twoSumWithValues(arr, target) {
  arr.sort((a,b) => a - b)
  let left = 0;
  let right = arr.length  - 1;
  const result = []
  while (left < right) {
    if (arr[left] + arr[right] < target) {
      left++;
    } else if (arr[left] + arr[right] > target) {
      right--;
    } else {
      result.push(...[arr[left], arr[right]])
      break
    }
  }
  return result
}
console.log(twoSumWithValues(arr, target))
