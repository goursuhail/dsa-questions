function longestCommonSubsequence(text1, text2) {
    const m = text1.length;
    const n = text2.length;
    
    const dp = Array.from({length: m+1}, () => Array(n+1).fill(0))
    for (let i=1; i<=m; i++){
      for (let j=1; j<=n; j++) {
        if (text1[i-1] == text2[j-1]) {
          dp[i][j] = 1 + dp[i-1][j-1]
        } else {
          dp[i][j] = Math.max(dp[i-1][j], dp[i][j-1])
        }
      }
    }
    
    // return dp[m][n]
    let i = m;
    let j = n;
    const lcs =  [];
    
    while (i > 0 && j > 0) {
      if (text1[i-1] == text2[j-1]) {
        lcs.push(text1[i-1])
        i--;
        j--;
      } else if (dp[i-1][j] > dp[i][j-1]) {
        i--;
      } else {
        j--;
      }
    }
    lcs.reverse()
    return {
      length: dp[m][n],
      str: lcs.join("")
    }
  }
  
  // Example usage
  const text1 = "abcde";
  const text2 = "ace";
  console.log("Length of LCS:", longestCommonSubsequence(text1, text2));
  // Length of LCS: { length: 3, str: 'ace' }

  