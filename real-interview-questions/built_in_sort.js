console.log([ 1, 99, 22, 101, 212].sort())

// Output:  [ 1, 101, 212, 22, 99 ]
// Explanation: In JavaScript, Array.prototype.sort() converts elements to strings by default and then sorts them
//  lexicographically (dictionary order), not numerically.