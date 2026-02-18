// print from 1 to n with incrementing wait duration. wait for 1 second to print 1, wait for 2 seconds to print 2, and so on until n.

function fn(num) {
    return function() {
        let n = 1;
        while (n <= num) {
        let current = n
        setTimeout(() => {
            console.log('num value -', current)
        }, current * 1000)
         n++;
        }
    }
}
const n = 5;
const inner = fn(n);
inner();
