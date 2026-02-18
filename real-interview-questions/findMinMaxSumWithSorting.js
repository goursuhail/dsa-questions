function findMinMaxSum(arr, n, k) {
    arr.sort((a, b) => a - b);
    const totalSum = arr.reduce((s, v) => s + v, 0);
    
    let minNum = 0
    for (let i=0; i<k; i++) {
      minNum = arr[i]
    }
    
    let maxNum = 0;
    for (let i=n-k; i<n; i++) {
      maxNum = arr[i]
    }
  
    const minSum = totalSum - maxNum;
    const maxSum = totalSum - minNum;
    return [minSum, maxSum]
  }
  
  const arr = [1,2,3,4,5]
  const n = 5
  const k = 1
  
  console.log(findMinMaxSum(arr, n, k))