/**
 * @param {number[]} nums
 * @return {number[]}
 */
var singleNumber = function (nums) {
    const n = nums.length
    let prefix = 0
    for (let i = 0; i < n; i++) {
        prefix ^= nums[i]
    }

    const lsb = prefix & -prefix
    let prefixA = 0
    let prefixB = 0
    for (let i = 0; i < n; i++) {
        const num = nums[i]
        if ((num & lsb) === 0) {
            prefixB ^= num
        }
        else {
            prefixA ^= num
        }
    }
    return [prefixA, prefixB]
};
