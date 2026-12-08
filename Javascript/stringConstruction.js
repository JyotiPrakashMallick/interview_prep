/**
 * Problem: String Construction
 *
 * Amanda wants to construct a copy `p` of a lowercase string `s` using two operations:
 * 1. Append a single character to `p` at a cost of 1 dollar.
 * 2. Choose any substring of `p` and append it to `p` at a cost of 0 dollars.
 * Return the minimum cost to construct `p = s`.
 *
 * Key Insight (Distinct Character Count via 26-Bit Bitmask):
 * 1. Whenever a character `c` has already appeared in `p`, `c` itself is a valid substring
 *    of `p` of length 1, so appending `c` costs 0 dollars.
 * 2. Whenever a character `c` has NOT appeared in `p` yet, no substring of `p` contains `c`,
 *    so Amanda must pay 1 dollar to append `c` for the first time.
 * 3. Therefore, the minimum total cost equals the number of distinct characters in `s`.
 * 4. We track seen characters in a single 26-bit integer `mask` and stop early if `cost === 26`.
 *
 * Time Complexity: O(n) - Single linear scan over `s` (n <= 10^5), exiting early if all 26 letters appear.
 * Space Complexity: O(1) - Only scalar integers `mask` and `cost` are used.
 *
 * @param {string} s - Target string of lowercase English letters
 * @returns {number} - Minimum cost in dollars
 */
function stringConstruction(s) {
    let mask = 0;
    let cost = 0;

    for (let i = 0; i < s.length; i++) {
        const bit = 1 << (s.charCodeAt(i) - 97);
        if ((mask & bit) === 0) {
            mask |= bit;
            cost++;
            if (cost === 26) break;
        }
    }

    return cost;
}

// Verification tests
console.log(stringConstruction("abcd"));   // Expected: 4
console.log(stringConstruction("abab"));   // Expected: 2
console.log(stringConstruction("abcabc")); // Expected: 3
console.log(stringConstruction("scfg"));   // Expected: 4
console.log(stringConstruction("bccb"));   // Expected: 2

module.exports = stringConstruction;
