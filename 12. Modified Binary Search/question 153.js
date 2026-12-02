/**
 * @param {number[]} nums
 * @return {number}
 */
var findMin = function (nums) {
    let lo = 0, hi = nums.length - 1, mid
    while (lo <= hi) {
        mid = (lo + hi) >> 1
        if (lo === hi) return nums[mid]
        if (nums[hi] > nums[mid]) hi = mid
        else lo = mid + 1
    }
};
