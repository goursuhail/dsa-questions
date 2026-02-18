const str = "abcabcbb";
// output = abc and length 3

function lengthOfLongestSubstring(str) {
  let maxLength = 0;
  let start = 0;
  const seen = new Set();
  let maxStart = 0
  let subStr = ''
  
  for (let end=0; end<str.length; end++) {
    while(seen.has(str[end])) {
      seen.delete(str[end]);
      start++;
    }
    seen.add(str[end]);
    
    // maxLength = Math.max(maxLength, end - start + 1)
    if (end - start + 1 > maxLength) {
      maxLength = end - start + 1;
      maxStart = start;
    }
  }
  
  subStr = str.substring(maxStart, maxStart + maxLength)
  
  return subStr
  
}
console.log(lengthOfLongestSubstring(str));