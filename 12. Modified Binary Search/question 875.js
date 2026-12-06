/**
 * @param {number[]} piles
 * @param {number} h
 * @return {number}
 */
var minEatingSpeed = function (piles, h) {
    const [max, sum] = piles.reduce(([high, agg], cur) =>
        [high > cur ? high : cur, agg + cur]
        , [0, 0])
    let lo = (sum / h) | 0, hi = max

    const canEat = (rate) => {
        let timeLeft = h
        for (let i = 0; i < piles.length; i++) {
            timeLeft -= Math.ceil(piles[i] / rate)
        }
        if (timeLeft < 0) return false
        return true
    }

    while (lo < hi) {
        const mid = (lo + hi) >> 1
        if (canEat(mid)) hi = mid
        else lo = mid + 1
    }
    return lo
};
