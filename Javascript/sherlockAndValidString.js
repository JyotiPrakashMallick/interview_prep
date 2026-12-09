/**
 * Problem: Sherlock and the Valid String
 *
 * A string `s` is valid if all characters in `s` appear the exact same number of times,
 * OR if removing just 1 character at 1 index makes all remaining characters occur the same
 * number of times. Return "YES" if valid, otherwise "NO".
 *
 * Key Insight (Frequency-of-Frequencies Analysis):
 * 1. Count character frequencies into a fixed `Int32Array(26)`.
 * 2. Group non-zero frequencies into a `freqCount` Map (`frequency -> how many letters have it`).
 * 3. Evaluate the number of distinct frequencies:
 *    - 1 distinct frequency: Already valid -> "YES".
 *    - > 2 distinct frequencies: Impossible to equalize with 1 deletion -> "NO".
 *    - 2 distinct frequencies (sorted so `f1 < f2`, with counts `c1` and `c2`):
 *      - Case A (`f1 === 1 && c1 === 1`): Delete the single character occurring once -> "YES".
 *      - Case B (`f2 - f1 === 1 && c2 === 1`): Delete one copy of the single character occurring `f2` times -> "YES".
 *      - Otherwise -> "NO".
 *
 * Time Complexity: O(n) - Single pass over `s` (n <= 10^5), plus constant <= 26 bucket inspection.
 * Space Complexity: O(1) - Fixed 26-element `Int32Array` and a Map with at most 26 entries.
 *
 * @param {string} s - Input string of lowercase English letters
 * @returns {string} - "YES" or "NO"
 */
function isValid(s) {
    const charFreq = new Int32Array(26);
    for (let i = 0; i < s.length; i++) {
        charFreq[s.charCodeAt(i) - 97]++;
    }

    const freqCount = new Map();
    for (let k = 0; k < 26; k++) {
        const f = charFreq[k];
        if (f > 0) {
            freqCount.set(f, (freqCount.get(f) || 0) + 1);
        }
    }

    if (freqCount.size <= 1) {
        return "YES";
    }
    if (freqCount.size > 2) {
        return "NO";
    }

    const entries = Array.from(freqCount.entries()).sort((a, b) => a[0] - b[0]);
    const [f1, c1] = entries[0];
    const [f2, c2] = entries[1];

    if ((f1 === 1 && c1 === 1) || (f2 - f1 === 1 && c2 === 1)) {
        return "YES";
    }

    return "NO";
}

// Verification tests
console.log(isValid("abc"));               // Expected: "YES"
console.log(isValid("abcc"));              // Expected: "YES"
console.log(isValid("abccc"));             // Expected: "NO"
console.log(isValid("aabbcd"));            // Expected: "NO"
console.log(isValid("aabbccddeefghi"));    // Expected: "NO"
console.log(isValid("abcdefghhgfedecba")); // Expected: "YES"
console.log(isValid("aabbc"));             // Expected: "YES"

module.exports = isValid;
