/**
 * // This is the MountainArray's API interface.
 * // You should not implement it, or speculate about its implementation
 * function MountainArray() {
 *     @param {number} index
 *     @return {number}
 *     this.get = function(index) {
 *         ...
 *     };
 *
 *     @return {number}
 *     this.length = function() {
 *         ...
 *     };
 * };
 */

/**
 * @param {number} target
 * @param {MountainArray} mountainArr
 * @return {number}
 */
var findInMountainArray = function (target, mountainArr) {
    const n = mountainArr.length()
    let lo = 1, hi = n - 2

    while (lo < hi) {
        const m = (lo + hi) >> 1
        const mid = mountainArr.get(m)
        const right = mountainArr.get(m + 1)
        if (mid < right) lo = m + 1
        else hi = m
    }
    const peak = lo
    const highest = mountainArr.get(peak)
    if (highest === target) return peak
    else if (highest < target) return -1

    lo = 0, hi = peak - 1
    while (lo <= hi) {
        const m = (lo + hi) >> 1
        const mid = mountainArr.get(m)
        if (mid === target) return m
        else if (target > mid) lo = m + 1
        else hi = m - 1
    }

    lo = peak + 1, hi = n - 1
    while (lo <= hi) {
        const m = (lo + hi) >> 1
        const mid = mountainArr.get(m)
        if (mid === target) return m
        else if (target < mid) lo = m + 1
        else hi = m - 1
    }

    return -1
};
