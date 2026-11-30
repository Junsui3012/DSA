/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var search = function (nums, target) {
    let lo = 0, hi = nums.length - 1, mid
    while (lo <= hi) {
        mid = ((lo + hi) / 2) | 0
        if (target === nums[mid]) return mid
        else if (nums[lo] <= nums[mid]) {
            if (target < nums[mid] && target >= nums[lo]) {
                hi = mid - 1
            }
            else {
                lo = mid + 1
            }
        }
        else {
            if (target <= nums[hi] && target > nums[mid]) {
                lo = mid + 1
            }
            else {
                hi = mid - 1
            }
        }
    }
    return -1
};
