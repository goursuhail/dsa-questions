const arr = [2,7,15,11];
const target = 9;

// output = [0, 1]

function twoSumWithIndices(arr, target) {
  // Store the value with index
 const numWithIdx = arr.map((val, idx) => {
   return {val, idx}
 })
 // sort the array by val property
 numWithIdx.sort((a, b) => a.val - b.val)
 
 // apply two pointer approach
 let left = 0;
 let right = numWithIdx.length - 1;
 while (left < right) {
   const sum = numWithIdx[left].val + numWithIdx[right].val;
   if (sum < target) {
     left++;
   } else if (sum > target) {
     right--;
   } else {
     return [numWithIdx[left].idx, numWithIdx[right].idx];
   }
 }
 return -1
}
console.log(twoSumWithIndices(arr, target))