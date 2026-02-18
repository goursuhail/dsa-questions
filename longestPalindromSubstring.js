const str = "babad";

// output - aba

function longestPalindrome(str) {
  let start = 0;
  let end = 0;
  const len = str.length
  
  const expandAroundCenter = (left, right) => {
    while (left >= 0 && right < len && str[left] == str[right]) {
      left--;
      right++;
    }
    if (right - left - 1 > end - start) {
      start = left + 1;
      end = right - 1;
    }
  }
  for (let i=0; i<len; i++) {
    // odd length
    expandAroundCenter(i, i);
    // even length
    expandAroundCenter(i, i+1)
  }
  return str.substring(start, end+1)
}
console.log(longestPalindrome(str))