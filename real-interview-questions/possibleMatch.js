// Input: words = ['cat', 'dog', 'dada']  
//   Query: 'ctay'  

//   Output: 'cat'

function fn(arr, query) {
    const tracking = {};
    for (let val of arr) {
      const countChar = {};
      for (let char of val) {
        countChar[char] = countChar[char] ? countChar[char] + 1 : 1;
      }
      tracking[val] = countChar;
    }
    
    
    const queryCount = {};
    for (let char of query) {
      queryCount[char] = queryCount[char] ? queryCount[char] + 1 : 1;
    }
    
    
    for (let word of arr) {
      const wordCount = tracking[word];
      let isValid = true;
      for (let char in wordCount) {
        if (!queryCount[char] || queryCount[char] < wordCount[char]) {
          isValid = false;
          break;
        }
      }
      if (isValid) return word;
    }
    
    return null
    
  }
  const words = ['cat', 'dog', 'dada'];
  const query = 'ctay'
  console.log(fn(words, query))
  
  
  
  