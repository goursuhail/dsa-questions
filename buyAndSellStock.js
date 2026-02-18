const prices = [7,1,5,3,6,4]
// Output: 5
// Explanation: Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6-1 = 5.
// Note that buying on day 2 and selling on day 1 is not allowed because you must buy before you sell.
// leetcode - https://leetcode.com/problems/best-time-to-buy-and-sell-stock/

function maxProfit(arr) {
    let maxProfit = 0;
    let bestBuy = arr[0];
    for (let i=0; i<arr.length; i++) {
        if (arr[i] > bestBuy) {
            maxProfit = Math.max(maxProfit, arr[i] - bestBuy)
        }
        bestBuy = Math.min(bestBuy, arr[i])
    }
    return maxProfit
}
console.log(maxProfit(prices))