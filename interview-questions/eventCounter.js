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
        return this.events.filter(ts => ts >= startTime);
    }
    
    _cleanup(now) {
        const cutoff = now - 60 * 1000;
        while (this.events.length && this.events[0] < cutoff) {
            this.events.shift();
        }
    }
}

const counter = new EventCounter();

setTimeout(() => counter.onEvent(), 1000);
setTimeout(() => counter.onEvent(), 4000);

setTimeout(() => {
    console.log('last 10 sec', counter.getCountLast10Seconds())
    console.log('last 60 sec', counter.getCountLast60Seconds())
}, 5000)
