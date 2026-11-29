/**
 * Problem: XOR Matrix
 *
 * Row i is generated from row i-1 by:
 *   a[i][j] = a[i-1][j] ^ a[i-1][(j + 1) % n]
 * Given the first row, return row m-1 (m can be up to 10^18).
 *
 * Key Insight (power-of-two jumps):
 * 1. One step maps row[j] -> row[j] ^ row[j+1] (indices mod n).
 * 2. After t steps, row[j] is the XOR of row[j+i] for every i where C(t, i) is odd.
 * 3. For t = 2^p, C(2^p, i) is odd only for i = 0 and i = 2^p (Lucas' theorem), so:
 *      after 2^p steps: row[j] -> row[j] ^ row[(j + 2^p) % n]
 * 4. The steps compose, so write m - 1 in binary and apply one O(n) jump
 *    for every set bit. That is at most 60 jumps for m <= 10^18.
 *
 * Precision note:
 * - m can reach 10^18 > 2^53, so it is handled as a BigInt.
 *   Pass it as a string or BigInt so it is read exactly.
 *
 * Time Complexity: O(n log m)
 * Space Complexity: O(n)
 *
 * @param {bigint|string|number} m - Number of rows
 * @param {number[]} firstRow - First row of the matrix
 * @returns {number[]} - The last row of the matrix
 */
function xorMatrix(m, firstRow) {
    const n = firstRow.length;
    let row = firstRow.slice();
    let steps = BigInt(m) - 1n; // rows to generate after the first
    let shift = 1 % n;          // 2^p mod n for the current bit p

    while (steps > 0n) {
        if (steps & 1n) {
            const next = new Array(n);
            for (let j = 0; j < n; j++) {
                next[j] = row[j] ^ row[(j + shift) % n];
            }
            row = next;
        }
        shift = (shift * 2) % n;
        steps >>= 1n;
    }

    return row;
}

// Brute force for verification on small m
function xorMatrixBrute(m, firstRow) {
    const n = firstRow.length;
    let row = firstRow.slice();
    for (let i = 1; i < m; i++) {
        row = row.map((v, j) => v ^ row[(j + 1) % n]);
    }
    return row;
}

// Verification Test Cases
if (require.main === module) {
    console.log("Sample 0 (m=2):", xorMatrix(2, [6, 7, 1, 3]).join(" ")); // Expected: 1 6 2 5

    // Randomized check against brute force
    let ok = true;
    for (let t = 0; t < 500; t++) {
        const n = 1 + Math.floor(Math.random() * 10);
        const m = 1 + Math.floor(Math.random() * 200);
        const arr = Array.from({ length: n }, () => Math.floor(Math.random() * 1e9));
        if (xorMatrix(m, arr).join() !== xorMatrixBrute(m, arr).join()) {
            ok = false; console.log("Mismatch:", m, arr); break;
        }
    }
    console.log("Random brute-force check:", ok ? "PASS" : "FAIL");

    // Large input: n = 10^5, m = 10^18
    const big = Array.from({ length: 100000 }, (_, i) => i);
    const t0 = Date.now();
    xorMatrix("1000000000000000000", big);
    console.log("Large n=1e5, m=1e18:", Date.now() - t0, "ms");
}

module.exports = { xorMatrix };
