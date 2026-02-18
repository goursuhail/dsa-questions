/* 
A debounce function in JavaScript is a higher-order function that delays the execution of a given function until after a specified amount of time has passed since the last time it was invoked.

In simpler words:
👉 Debouncing makes sure that a function is not called too often, but only after the user stops triggering it for a certain period.

How it works

You wrap a function with debounce(fn, delay).

When the debounced function is repeatedly called, it resets a timer each time.

The original function (fn) only executes if no new calls occur within the given delay.
*/


function debounce(func, delay) {
    let timeout;
    return function (...args) {
      clearTimeout(timeout); // reset previous timer
      timeout = setTimeout(() => {
        func.apply(this, args);
      }, delay);
    };
  }
  
  // Usage
  const handleResize = debounce(() => {
    console.log("Window resized!");
  }, 500);
  
  window.addEventListener("resize", handleResize);
  

/* 
Here:
If the user keeps resizing the window, handleResize won’t run every millisecond.
It will run once after the user stops resizing for 500ms.
*/