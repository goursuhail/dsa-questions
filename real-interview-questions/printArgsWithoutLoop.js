// Task Description
// Write a javascript function which accepts any number of parameters of any data type and prints all of them
// Ps: Donot use any looping methods to iterate over arguments


function printAll(...args) {
    function helper(index) {
      if (index >= args.length) return;
      console.log(args[index]);
      helper(index + 1);
    }
  
    helper(0);
  }
  
  // Example usage
  printAll(1, "hello", true, { a: 10 }, [1, 2, 3], null);
    // Output:  


/* 
Which is the greater number 3**75 or 2**100 --> 3**75 is greater than 2**100. bec
interview friendly answers will be - ause 3**75 = (3**3)**25 = 27**25 and 2**100 = (2**4)**25 = 16**25. since 27 > 16, therefore 3**75 > 2**100.

console.log([ 1, 99, 22, 101, 212].sort()) -->> In JavaScript, Array.prototype.sort() converts elements to strings by default and then sorts them lexicographically (dictionary order), not numerically.

1, 22, 99, 101, 212

Task Description
Write a javascript function which accepts any number of parameters of any data type and prints all of them
Ps: Donot use any looping methods to iterate over arguments

print from 1 to n with incrementing wait duration. wait for 1 second to print 1, wait for 2 seconds to print 2, and so on until n.
*/    