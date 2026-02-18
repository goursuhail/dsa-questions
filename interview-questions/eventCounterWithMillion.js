class EventCounter {
    constructor() {
      this.buckets = Array(60).fill(null).map(() => ({ timestamp: 0, count: 0 }));
    }
  
    onEvent() {
      const now = Date.now();
      const currentSecond = Math.floor(now / 1000);
      const index = currentSecond % 60;
  
      const bucket = this.buckets[index];
      if (bucket.timestamp !== currentSecond) {
        // Reset if bucket is from an older time window
        bucket.timestamp = currentSecond;
        bucket.count = 0;
      }
  
      bucket.count++;
    }
  
    getCountLast10Seconds() {
      return this._getCountInWindow(10);
    }
  
    getCountLast60Seconds() {
      return this._getCountInWindow(60);
    }
  
    _getCountInWindow(seconds) {
      const now = Math.floor(Date.now() / 1000);
      let total = 0;
  
      for (let i = 0; i < seconds; i++) {
        const ts = now - i;
        const bucket = this.buckets[ts % 60];
        if (bucket.timestamp === ts) {
          total += bucket.count;
        }
      }
      return total;
    }
  }
  