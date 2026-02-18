const n = 5;

// output - 120

function fn(n) {
   if (n == 1) {     // base case
       return 1;
   }
   return n * fn(n - 1);  // recursive case
}

console.log(fn(n));
