function prisonerNumRelease(cells, n) {
    let releaseCount = 0;
    for (let i = 0; i < n; i++) {
        if (cells[i] === 0) {
            releaseCount++;
            for (let j = i; j < n; j++) {
                cells[j] = cells[j] === 0 ? 1 : 0;
            }
        }
    }
    return releaseCount;
}

const n = 7;
const cells = [0, 0, 1, 0, 1, 1, 0];
console.log(prisonerNumRelease(cells, n)); // Output: 5

