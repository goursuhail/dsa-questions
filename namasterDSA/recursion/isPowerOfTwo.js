const n = 16;

// Function to check if a number is a power of two using recursion
// output - true

function isPowerOfTwo(n) {
    if (n <= 0) return false;
    if (n == 1) return true;
    if (n % 2 != 0) return false;
    return isPowerOfTwo(n / 2);
}
console.log(isPowerOfTwo(n))