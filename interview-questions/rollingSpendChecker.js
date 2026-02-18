const DAY_MS = 24 * 60 * 60 * 1000;

class RollingSpendChecker {
  constructor(threshold) {
    this.threshold = threshold;
    this.userData = new Map();
  }
  
  processTransaction(tx) {
    const {userId, amount, timestamp} = tx;
    if (!this.userData.has(userId)) {
        this.userData.set(userId, {queue: [], sum: 0})
    }
    
    // add the transactions
    const data = this.userData.get(userId)
    data.sum += amount;
    data.queue.push(tx);
    
    // remove older transactions
    const cutoff = timestamp - DAY_MS;
    while (data.queue.length > 0 && data.queue[0].timestamp < cutoff) {
      const old = data.queue.shift();
      data.sum -= old.sum;
    }
    
    return data.sum > this.threshold
    
  }
}





// Create checker with threshold 100
const checker = new RollingSpendChecker(100);

const T = 1700000000000; // example base timestamp

const transactions = [
  { userId: "u1", amount: 30, timestamp: T },
  { userId: "u1", amount: 40, timestamp: T + 1000 },
  { userId: "u1", amount: 50, timestamp: T + 2000 },
  { userId: "u1", amount: 10, timestamp: T + 86400000 + 5000 }, // after 24 hours
  { userId: "u2", amount: 90, timestamp: T },
  { userId: "u2", amount: 20, timestamp: T + 3000 }
];

const results = transactions.map(tx => checker.processTransaction(tx));

console.log(results);
