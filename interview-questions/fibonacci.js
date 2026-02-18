const terms = 6;
// output - 0, 1, 1, 2, 3, and 5. 

function fibonacciSeries(num) {
    if (num == 0) {
        return []
    }
    if (num == 1) {
        return [0]
    } 
    if (num == 2) {
        return [0, 1]
    }
    const series = [0, 1];
    for (let i=2; i<num; i++) {
        series.push(series[i-1] + series[i-2])
    }
    return series
}
console.log(fibonacci(terms))