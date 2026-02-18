class LRUCache<K,V> {
    private cache = new Map<K,V>()
    constructor (private readonly capacity: number) {}
    get (key: K): V | undefined {
        if(!this.cache.has(key)) {
            return undefined;
        }
        const value = this.cache.get(key);
        this.cache.delete(key);
        this.cache.set(key, value);
        return value;
    }
    put (key: K, value: V): void {
        if (this.cache.has(key)) {
            this.cache.delete(key);
        } else if (this.cache.size >= capacity){
            const oldestKey = this.cache.keys().next().value;
            this.cache.delete(oldestKey);
        }
        this.cache.set(key, value);
    }
}

const lru = new LRUCache<string, number>(3);

lru.put('a', 1); // Cache: {a: 1}
lru.put('b', 2); // Cache: {a: 1, b: 2}
lru.put('c', 3); // Cache: {a: 1, b: 2, c: 3}

console.log(lru.get('a')); // Returns 1, Cache: {b: 2, c: 3, a: 1}

lru.put('d', 4); // Evicts 'b', Cache: {c: 3, a: 1, d: 4}
console.log(lru.get('b')); // Returns undefined, since 'b' was evicted


class LRUCache {
    constructor(capacity) {
        this.cache = new Map();
        this.capacity = capacity;
    }

    get(key) {
        if (!this.cache.has(key)) {
            return undefined;
        }
        const value = this.cache.get(key);
        this.cache.delete(key);
        this.cache.set(key, value);
        return value;
    }

    put(key, value) {
        if (this.cache.has(key)) {
            this.cache.delete(key);
        } else if (this.cache.size >= this.capacity) {
            const oldestKey = this.cache.keys().next().value;
            this.cache.delete(oldestKey);
        }
        this.cache.set(key, value);
    }
}

const lru = new LRUCache(3);

lru.put('a', 1); // Cache: {a: 1}
lru.put('b', 2); // Cache: {a: 1, b: 2}
lru.put('c', 3); // Cache: {a: 1, b: 2, c: 3}

console.log(lru.get('a')); // Returns 1, Cache: {b: 2, c: 3, a: 1}

lru.put('d', 4); // Evicts 'b', Cache: {c: 3, a: 1, d: 4}
console.log(lru.get('b')); // Returns undefined, since 'b' was evicted
