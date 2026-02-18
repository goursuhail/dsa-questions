// Input: words = ["cat","bt","hat","tree"], chars = "atach"
// Output: 6
// Explanation: The strings that can be formed are "cat" and "hat" so the answer is 3 + 3 = 6.
// 1160. Find Words That Can Be Formed by Characters


function fn(words, chars) {
    const charsFreq = {};
    for (let char of chars) {
      charsFreq[char] = (charsFreq[char] || 0) + 1
    }
    
    console.log(charsFreq)
    
    const output = []
    for (let word of words) {
      const wordFreq = {};
      let isValid = true;
      for (let char of word) {
        if (!charsFreq[char]) {
          isValid = false;
          break;
        }
        wordFreq[char] = (wordFreq[char] || 0) + 1
        if (wordFreq[char] > charsFreq[char]) {
          isValid = false;
          break;
        }
      }
      
      if (isValid) output.push(word)
     
    }
    return output
  
  }
  const words = ["cat","bt","hat","tree"];
  const chars = "atach";
  console.log(fn(words, chars))
  
  // 
  // { c: 1, a: 2, t: 3, b: 1, h: 1, r: 1 }