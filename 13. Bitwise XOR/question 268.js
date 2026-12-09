/**
 * @param {number[]} nums
 * @return {number}
 */
var missingNumber = function(nums) {
    const n = nums.length
    let rangeXor = n
    let prefixXor = 0
    for (let i = 0; i < n; i++) {
        rangeXor ^= i
        prefixXor ^= nums[i]
    }
    return prefixXor ^ rangeXor
};
