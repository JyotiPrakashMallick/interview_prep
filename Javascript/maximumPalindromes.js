/**
 * Problem: Maximum Palindromes
 *
 * Given a lowercase string `s` and `q` queries `(l, r)` (1-based inclusive indices),
 * find the number of distinct maximum-length palindromes that can be formed by selecting
 * and rearranging a subset of characters from `s[l..r]`, modulo 10^9 + 7.
 *
 * Key Insight (Prefix Frequency Table + Multinomial Coefficient):
 * 1. Let `c[k]` be the frequency of letter `k` ('a'..'z') in substring `s[l..r]`.
 * 2. To maximize palindrome length, take all `p[k] = floor(c[k] / 2)` pairs of each letter
 *    for the left half (total half-length `P = sum(p[k])`), and if any letter has an odd
 *    count (`O = count of k where c[k] % 2 === 1`), choose 1 of those `O` letters as the center.
 * 3. Each unique arrangement of the left half (paired with a center choice) yields a distinct
 *    maximum-length palindrome. Thus:
 *      Answer = (P! / (p[0]! * p[1]! * ... * p[25]!)) * max(1, O)  mod (10^9 + 7)
 * 4. Precompute in `initialize(s)`:
 *    - 26 prefix frequency arrays (`Int32Array(n + 1)`) for O(1) range frequency lookup.
 *    - `fact[0..n]` and Fermat modular inverse factorials `invFact[0..n]`.
 *
 * Time Complexity:
 * - `initialize(s)`: O(26 * n) where n = |s| (n <= 10^5).
 * - `answerQuery(l, r)`: O(26) = O(1) per query (q <= 10^5).
 * Space Complexity: O(26 * n) for prefix frequency table and factorial tables.
 */

const MOD = 1000000007;

let prefixFreq = null;
let fact = null;
let invFact = null;

/**
 * Exact 30-bit modular multiplication without BigInt heap allocations.
 */
function mulMod(a, b) {
    const ah = a >>> 15;
    const al = a & 0x7fff;
    return (((ah * b) % MOD) * 32768 + al * b) % MOD;
}

function modPow(base, exp) {
    let res = 1;
    let b = base % MOD;
    let e = exp;
    while (e > 0) {
        if (e & 1) res = mulMod(res, b);
        b = mulMod(b, b);
        e >>>= 1;
    }
    return res;
}

/**
 * Precomputes prefix letter frequencies and factorial / inverse factorial tables.
 *
 * @param {string} s - Input lowercase string
 */
function initialize(s) {
    const n = s.length;
    prefixFreq = Array.from({ length: 26 }, () => new Int32Array(n + 1));

    for (let i = 0; i < n; i++) {
        const ch = s.charCodeAt(i) - 97;
        for (let k = 0; k < 26; k++) {
            prefixFreq[k][i + 1] = prefixFreq[k][i];
        }
        prefixFreq[ch][i + 1]++;
    }

    const maxHalf = Math.floor(n / 2) + 1;
    fact = new Int32Array(maxHalf + 1);
    invFact = new Int32Array(maxHalf + 1);

    fact[0] = 1;
    for (let i = 1; i <= maxHalf; i++) {
        fact[i] = mulMod(fact[i - 1], i);
    }

    invFact[maxHalf] = modPow(fact[maxHalf], MOD - 2);
    for (let i = maxHalf - 1; i >= 0; i--) {
        invFact[i] = mulMod(invFact[i + 1], i + 1);
    }
}

/**
 * Answers a 1-based inclusive range query [l, r].
 *
 * @param {number} l - 1-based start index
 * @param {number} r - 1-based end index
 * @returns {number} - Number of maximum-length palindromes modulo 10^9 + 7
 */
function answerQuery(l, r) {
    let totalPairs = 0;
    let oddCount = 0;
    let denomInv = 1;

    for (let k = 0; k < 26; k++) {
        const count = prefixFreq[k][r] - prefixFreq[k][l - 1];
        if (count > 0) {
            const pairs = count >> 1;
            if (pairs > 0) {
                totalPairs += pairs;
                denomInv = mulMod(denomInv, invFact[pairs]);
            }
            if (count & 1) {
                oddCount++;
            }
        }
    }

    let ans = mulMod(fact[totalPairs], denomInv);
    if (oddCount > 1) {
        ans = mulMod(ans, oddCount);
    }
    return ans;
}

// Verification tests
initialize("madamimadam");
console.log(answerQuery(4, 7));   // Expected: 2 ("amim" -> "mam", "mim")

initialize("week");
console.log(answerQuery(1, 4));   // Expected: 2 ("week" -> "ewe", "eke")
console.log(answerQuery(2, 3));   // Expected: 1 ("ee")

initialize("abab");
console.log(answerQuery(1, 4));   // Expected: 2 ("abba", "baab")

module.exports = { initialize, answerQuery };
