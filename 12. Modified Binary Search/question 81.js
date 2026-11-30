/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var search = function (nums, target) {
    let lo = 0, hi = nums.length - 1, mid
    while (lo <= hi) {
        mid = ((lo + hi) / 2) | 0
        while (lo < hi && nums[lo] === nums[mid] && nums[mid] === nums[hi]) {
            hi--
            lo++
        }
        if (target === nums[mid]) return true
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
    return false
};
