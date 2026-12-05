/**
 * @param {number[]} weights
 * @param {number} days
 * @return {number}
 */
var shipWithinDays = function (weights, days) {
    const n = weights.length
    let lo = weights.reduce((mx, cur) => mx > cur ? mx : cur), hi = 500 * 5 * (10 ** 4)

    const canDeliver = (capacity) => {
        let daysLeft = days
        let curLoad = 0
        for (const pack of weights) {
            curLoad += pack
            if (curLoad > capacity) {
                curLoad = pack
                daysLeft--
            }
            if (daysLeft <= 0) return false
        }
        return true
    }

    while (lo <= hi) {
        const mid = (lo + hi) >> 1
        if (lo === hi) return mid
        else if (canDeliver(mid)) hi = mid
        else lo = mid + 1
    }
};
// Alternate: range optimization
/**
var shipWithinDays = function (weights, days) {
    const n = weights.length
    const max = weights.reduce((mx, cur) => mx > cur ? mx : cur)
    const sum = weights.reduce((agg, cur) => agg + cur, 0)
    let hi = max + ((sum / days) | 0), lo = Math.max(max, (sum / days) | 0)

    const canDeliver = (capacity) => {
        let daysLeft = days
        let curLoad = 0
        for (const pack of weights) {
            curLoad += pack
            if (curLoad > capacity) {
                curLoad = pack
                daysLeft--
            }
            if (daysLeft <= 0) return false
        }
        return true
    }

    while (lo < hi) {
        const mid = (lo + hi) >> 1
        if (canDeliver(mid)) hi = mid
        else lo = mid + 1
    }
    return lo
};
*/
