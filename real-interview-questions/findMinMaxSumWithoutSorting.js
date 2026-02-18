function findMinMaxSum(arr, n, k) {
    const smallest = Array(k).fill(Infinity);
    const largest = Array(k).fill(-Infinity);
    let totalSum = 0;
    for (let num of arr) {
      totalSum += num;
      // update the smallest k
      let maxIndex = 0;
      for (let i=1; i<k; i++) {
        if (smallest[i] > smallest[maxIndex]) maxIndex = i;
      }
      if (num < smallest[maxIndex]) {
        smallest[maxIndex] = num;
      }
      
     
      
      // update the largest k
       let minIndex = 0;
      for (let i=1; i<k; i++) {
        if (largest[i] < largest[minIndex]) minIndex = i;
      }
      if (num > largest[minIndex]) {
        largest[minIndex] = num;
      }
    }
    
    const smallestKSum = smallest.reduce((s, v) => s + v, 0);
    const largestKSum = largest.reduce((s, v) => s + v, 0);
    
    const maxSum = totalSum - smallestKSum;
    const minSum = totalSum - largestKSum;
    
    return [minSum, maxSum]
    
  }
  
  const arr = [5, 6, 7]
  const n = 5
  const k = 2
  
  console.log(findMinMaxSum(arr, n, k))