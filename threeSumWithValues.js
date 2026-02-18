const arr = [2, 7, 1, 15, 11];
const target = 10;

// output- [ 1, 2, 7 ]

function threeSumWithValues(arr, target) {
 arr.sort((a, b) => a - b);
 const n = arr.length;
 for (let i=0; i<n-2; i++) {
   let left = i + 1;
   let right = n - 1;
   while (left < right) {
     const sum = arr[i] + arr[left] + arr[right];
     if (sum < target){
       left--;
     } else if (sum > target) {
       right--
     } else {
       return [arr[i], arr[left], arr[right]]
     }
   }
 }
 return []
}
console.log(threeSumWithValues(arr, target))