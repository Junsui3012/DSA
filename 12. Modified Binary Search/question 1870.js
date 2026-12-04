/**
 * @param {number[]} dist
 * @param {number} hour
 * @return {number}
 */
var minSpeedOnTime = function (dist, hour) {
    const n = dist.length
    if (hour <= n - 1) return -1
    hour = Math.round(100 * hour)

    let hi = 10 ** 7
    let lo = 1

    const canArrive = (s) => {
        let timeElapsed = 0
        for (let i = 0; i < n - 1; i++) {
            const d = dist[i]
            const t = d / s
            timeElapsed += Math.ceil(t)
        }
        const remaining = hour - 100 * timeElapsed
        return (dist[n - 1] * 100) <= (remaining * s)
    }

    while (lo <= hi) {
        const mid = (lo + hi) >> 1
        if (lo === hi) return mid
        else if (canArrive(mid)) hi = mid
        else lo = mid + 1
    }
};
