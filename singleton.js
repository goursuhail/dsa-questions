class MyClass {
    private static instance: MyClass;
  
    private constructor() {
      console.log("MyClass instance created");
    }
  
    static getInstance(): MyClass {
      if (!MyClass.instance) {
        MyClass.instance = new MyClass();
      }
      return MyClass.instance;
    }
  }
  
  const obj1 = MyClass.getInstance(); 
  const obj2 = MyClass.getInstance();
  
  console.log(obj1); // Same instance
  console.log(obj2); // Same instance

  /* Plain javascript
  
  class MyClass {
    static instance;
    constructor() {
        console.log('MyClass instanc created')
    }
    
    static getInstance() {
        if(!MyClass.instance) {
            MyClass.instance = new MyClass();
        }
        return MyClass.instance;
    }
}

const obj1 = MyClass.getInstance();
const obj2 = MyClass.getInstance();

console.log(obj1 == obj2)
  */