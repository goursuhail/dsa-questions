const teacherCourseMap = {
    "Doris Wilson": ["Music", "Arts", "History"],
    "Amy Smith": ["Sports", "Physics", "History"],
    "Geraldine Carpenter": ["Music", "History", "Chemistry"],
    "Ruth Carman": ["Chemistry", "Physics"],
    "Abigail Marlow": ["English", "Arts"]
  };
  
  
  // output - 
  // {
  //   Arts: ["Doris Wilson", "Abigail Marlow"],
  //   Chemistry: ["Geraldine Carpenter", "Ruth Carman"],
  //   English: ["Abigail Marlow"],
  //   History: ["Doris Wilson", "Amy Smith", "Geraldine Carpenter"],
  //   Music: ["Doris Wilson", "Geraldine Carpenter"],
  //   Physics: ["Amy Smith", "Ruth Carman"],
  //   Sports: ["Amy Smith"]
  // }
  
  function invertMap(teacherCourseMap) {
      const result = {};
      for (let key in teacherCourseMap) {
          const courses = teacherCourseMap[key]
          courses.forEach((course) => {
              if (!result[course]) {
                  result[course] = []
              } 
              result[course].push(key)
          })
      }
      return result
  }
  console.log(invertMap(teacherCourseMap))