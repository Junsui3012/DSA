/**
 * @param {number[]} arr
 * @param {number[][]} queries
 * @return {number[]}
 */
var xorQueries = function (arr, queries) {
    const n = arr.length
    const m = queries.length
    const lPrefix = new Int32Array(n)
    const res = new Int32Array(m)
    let prefix = 0

    for (let i = 0; i < n; i++) {
        prefix ^= arr[i]
        lPrefix[i] = prefix
    }

    for (let i = 0; i < m; i++) {
        const l = queries[i][0], r = queries[i][1]
        res[i] = lPrefix[l] ^ lPrefix[r] ^ arr[l]
    }
    return res
};
