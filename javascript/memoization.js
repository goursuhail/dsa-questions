// Input:
// fnName = "sum"
// actions = ["call","call","getCallCount","call","getCallCount"]
// values = [[2,2],[2,2],[],[1,2],[]]
// Output: [4,4,1,3,2]
// Explanation:
// const sum = (a, b) => a + b;
// const memoizedSum = memoize(sum);
// memoizedSum(2, 2); // "call" - returns 4. sum() was called as (2, 2) was not seen before.
// memoizedSum(2, 2); // "call" - returns 4. However sum() was not called because the same inputs were seen before.
// // "getCallCount" - total call count: 1
// memoizedSum(1, 2); // "call" - returns 3. sum() was called as (1, 2) was not seen before.
// // "getCallCount" - total call count: 2


function memoize(fn) {
    const cache = new Map();
    let callCounter = 0;
    
    function memoizeFn(...args) {
      const key = JSON.stringify(args);
      if (cache.has(key)) {
        return cache.get(key);
      }
      callCounter++;
      const result = fn(...args);
      cache.set(key, result)
      return result;
    }
    
    memoizeFn.getCallCount = function (){
      return callCounter;
    }
    
    return memoizeFn
  }
  
  
  function fn(actions, values) {
    const output = [];
    const sum = (a, b) => a + b;
    const memoizedSum = memoize(sum);
    
    for (let i=0; i<actions.length; i++) {
      if (actions[i] === 'call') {
        output.push(memoizedSum(...values[i]))
      } else if (actions[i] === 'getCallCount') {
        output.push(memoizedSum.getCallCount())
      }
    }
    return output
  }
  
  const actions = ["call","call","getCallCount","call","getCallCount"]
  const values = [[2,2],[2,2],[],[1,2],[]];
  console.log(fn(actions, values))
  
  
  
  