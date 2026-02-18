class EventCounter {
    constructor() {
        this.events = [];
    }
    
    onEvent() {
        const now = Date.now();
        this.events.push(now);
        this._cleanup(now);
    }
    
    getCountLast10Seconds() {
        const now = Date.now();
        this._cleanup(now)
        return this._counter(now - 10 * 1000)
    }
    
    getCountLast60Seconds() {
        const now = Date.now();
        this._cleanup(now);
        return this._counter(now - 60 * 1000)
    }
    
    _counter(startTime) {
        // Binary search for the finding the first event >= startTime
        let left = 0, right = this.events.length - 1;
        while (left <= right) {
            let mid = Math.floor((left + right) / 2);
            if (this.events[mid] < startTime) left = mid + 1;
            else right = mid - 1;
        }
        return this.events.length - left;
    }
    
    _cleanup(now) {
        const cutoff = now - 60 * 1000;
        let i = 0;
        while (i < this.events.length && this.events[i] < cutoff) i++;
        if (i > 0) this.events.slice(0, i);
    }
}

const counter = new EventCounter();

setTimeout(() => counter.onEvent(), 1000);
setTimeout(() => counter.onEvent(), 4000);

setTimeout(() => {
    console.log('last 10 sec', counter.getCountLast10Seconds())
    console.log('last 60 sec', counter.getCountLast60Seconds())
}, 5000)
