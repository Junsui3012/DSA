/**
 * @param {number[]} pref
 * @return {number[]}
 */
var findArray = function (pref) {
    const n = pref.length
    const res = new Array(n)
    let prefix = 0

    for (let i = 0; i < n; i++) {
        const p = pref[i]
        res[i] = prefix ^ p
        prefix ^= res[i]
    }
    return res
};
