/**
 * @param {number[]} nums
 * @return {number}
 */
var singleNonDuplicate = function (nums) {
    let lo = 0, hi = nums.length - 1, mid
    while (lo <= hi) {
        mid = (lo + hi) >> 1
        if (mid % 2 === 1) mid--
        const ele = nums[mid]
        const right = mid + 1 < nums.length ? nums[mid + 1] : -1

        // our result will always be at an even index 0, 2, 6...
        // imagine for a second all elements appear twice
        // if we check right of every even index, we should
        // always find it equal to current element.
        // if it's not, it means that a single element has
        // disrupted this rule somewhere left of the current position
        if (lo === hi) return ele
        else if (ele !== right) hi = mid
        else lo = mid + 2
    }
};
