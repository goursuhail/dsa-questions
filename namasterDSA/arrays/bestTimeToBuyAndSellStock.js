const prices = [7, 1, 5, 3, 6, 4];

// output - { maxProfit: 5, minPrice: 1 }

function bestTimeToBuyAndSellStock(prices) {
    let minPrice = prices[0];
    let maxProfit = 0;
    for (let i=1; i<prices.length; i++) {
        maxProfit = Math.max(prices[i] - minPrice, maxProfit);
        minPrice = Math.min(prices[i], minPrice)
    }
    return {
        maxProfit,
        minPrice
    }
}
console.log(bestTimeToBuyAndSellStock(prices));