const strs = ["flower", "flow", "flight"];

// output - fl

function longestCommonPrefix(arr) {
    let prefix = arr[0];
    for (let i=1; i<arr.length; i++) {
      while(arr[i].indexOf(prefix) !== 0) {
          prefix = prefix.slice(0, -1)
          if(!prefix) {
              return ""
          }
      }
    }
    return prefix
}
console.log(longestCommonPrefix(strs))