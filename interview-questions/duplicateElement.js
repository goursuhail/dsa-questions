const input = ["a", "a", "b", "b", "c"];
// output = a,b

function duplicateElement(arr) {
   const tracking = {};
   const duplicates = [];
   for (let char of arr) {
       if (tracking[char]) {
           duplicates.push(char)
       } else {
           tracking[char] = true
       }
   }
   return duplicates.join(",")
}
console.log(duplicateElement(input))