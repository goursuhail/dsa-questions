const obj = {
    name: "suhail",
    hobbies: ["cricket", "singing"]
  };
  
  
  function deepClone(obj) {
      if (obj == null || typeof obj != 'object') {
          return obj
      }
      
      if (Array.isArray(obj)) {
          return obj.map(item => deepClone(item))
      }
      
      let clonedObj = {};
      for (let key in obj) {
          if (obj.hasOwnProperty(key)) {
              clonedObj[key] = deepClone(obj[key])
          }
      }
      return clonedObj
  }
  
  const clonedObj = deepClone(obj)
  
  clonedObj.hobbies.push('reading')
  
  console.log('original', obj)
  console.log('cloned', clonedObj)