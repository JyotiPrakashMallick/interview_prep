/**
 * Problem: Pangrams
 *
 * A pangram is a string that contains every letter of the English alphabet.
 * Given a sentence s, ignore case and determine whether it is a pangram.
 * Return "pangram" if it contains all 26 letters ('a'-'z'), otherwise return "not pangram".
 *
 * Key Insight (26-Bit Bitmask):
 * 1. An English alphabet has 26 letters, so presence of every letter can be tracked
 *    inside a single 32-bit integer bitmask (`seenMask`).
 * 2. Setting bit 5 (`code | 32`) converts uppercase ASCII letters ('A'-'Z', 65-90)
 *    to lowercase ('a'-'z', 97-122) in O(1) without allocating a lowercase copy of s.
 * 3. For each letter index `idx = (code | 32) - 97` in `[0, 25]`, set bit `1 << idx`.
 * 4. Once `seenMask === FULL_ALPHABET_MASK` ((1 << 26) - 1), exit early and return "pangram".
 *
 * Time Complexity: O(n) - Single pass over the string of length n (early exit when all 26 letters are seen).
 * Space Complexity: O(1) - Uses only a single integer bitmask.
 *
 * @param {string} s - The sentence to test
 * @returns {string} - "pangram" or "not pangram"
 */
function pangrams(s) {
    const FULL_ALPHABET_MASK = (1 << 26) - 1;
    let seenMask = 0;

    for (let i = 0; i < s.length; i++) {
        const idx = (s.charCodeAt(i) | 32) - 97;
        if (idx >= 0 && idx < 26) {
            seenMask |= (1 << idx);
            if (seenMask === FULL_ALPHABET_MASK) {
                return "pangram";
            }
        }
    }

    return "not pangram";
}

// Verification tests
console.log(pangrams("The quick brown fox jumps over the lazy dog"));
// Expected: "pangram"

console.log(pangrams("We promptly judged antique ivory buckles for the next prize"));
// Expected: "pangram"

console.log(pangrams("We promptly judged antique ivory buckles for the prize"));
// Expected: "not pangram"

module.exports = pangrams;
