const n = 7;
// output - 1,2,3,4,5,6,7

function fn(num, current = 1, result = []) {
  if (current > num) {
      return result;
  }
  result.push(current);
  return fn(num, current + 1, result)
}
console.log(fn(n))