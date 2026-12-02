/**
 * @param {number[]} nums
 * @return {number}
 */
var findPeakElement = function (nums) {
    const n = nums.length
    let lo = -1, hi = n, mid
    while (lo < hi) {
        mid = ((lo + hi) / 2) | 0
        const peak = nums[mid]
        const left = mid - 1 < 0 || mid - 1 === n ? -Infinity : nums[mid - 1]
        const right = mid + 1 < 0 || mid + 1 === n ? -Infinity : nums[mid + 1]
        if (left < peak && right < peak) return mid
        else if (peak < right) {
            lo = mid + 1
        }
        else {
            hi = mid
        }
    }
};
// Alternate: general solution
/**
var findPeakElement = function (nums) {
    let lo = 0, hi = nums.length - 1
    while (lo < hi) {
        const mid = (lo + hi) >> 1
        if (nums[mid] < nums[mid + 1]) lo = mid + 1
        else hi = mid
    }
    return lo
};
*/
