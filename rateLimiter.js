function rateLimiter() {
    const ipRequestMap = new Map();
  
    return function (req, res, next) {
      const currentTime = Date.now();
      const ip = req.ip;
  
      if (!ipRequestMap.has(ip)) {
        ipRequestMap.set(ip, []);
      }
  
      let timestamps = ipRequestMap.get(ip);
  
      // Keep only timestamps from the last 1 second
      timestamps = timestamps.filter(
        (timestamp) => currentTime - timestamp < 1000
      );
  
      if (timestamps.length >= 5) {
        return res.status(429).send("Too many requests. Please try again later.");
      }
  
      timestamps.push(currentTime);
      ipRequestMap.set(ip, timestamps);
  
      next();
    };
  }


  function rateLimiter() {
    const ipRequestMap = new Map();
    const TIME_WINDOW = 5 * 60 * 1000; // 5 minutes in milliseconds
    const MAX_REQUESTS = 5;

    return function (req, res, next) {
        const currentDate = Date.now();
        const ip = req.ip;

        if (!ipRequestMap.has(ip)) {
            ipRequestMap.set(ip, []);
        }

        let timestamps = ipRequestMap.get(ip);
        // Filter timestamps within the 5-minute window
        timestamps = timestamps.filter((timestamp) => currentDate - timestamp <= TIME_WINDOW);

        if (timestamps.length >= MAX_REQUESTS) {
            return res.status(429).send("Too many requests, please try again after 5 minutes.");
        }

        timestamps.push(currentDate);
        ipRequestMap.set(ip, timestamps);

        next();
    };
}

// Use the middleware
app.use(rateLimiter());
