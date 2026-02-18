const n = 5

// output - 15

function fn(n) {
  if (n == 1) {
      return 1
  }
  return 5 + fn(n - 1)
}
console.log(fn(n))