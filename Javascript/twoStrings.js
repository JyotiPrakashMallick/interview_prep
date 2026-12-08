/**
 * Problem: Two Strings
 *
 * Given two strings `s1` and `s2`, determine whether they share a non-empty common substring.
 * Return "YES" if they do, otherwise return "NO".
 *
 * Key Insight (1-Character Substring Reduction + 26-Bit Bitmask):
 * 1. Any non-empty common substring contains at least one single character, and any shared
 *    single character is itself a valid common substring of length 1.
 * 2. Therefore, `s1` and `s2` share a common substring iff they share at least one letter.
 * 3. Record all letters present in `s1` using a 26-bit integer bitmask (`mask`).
 *    (Stop scanning `s1` early if all 26 letters are already present!)
 * 4. Scan `s2` and immediately return "YES" on the first character whose bit is set in `mask`.
 *
 * Time Complexity: O(|s1| + |s2|) - Linear scan with early exit (|s1|, |s2| <= 10^5).
 * Space Complexity: O(1) - Only a single integer bitmask is used.
 *
 * @param {string} s1 - First lowercase string
 * @param {string} s2 - Second lowercase string
 * @returns {string} - "YES" or "NO"
 */
function twoStrings(s1, s2) {
    const FULL_MASK = (1 << 26) - 1;
    let mask = 0;

    for (let i = 0; i < s1.length; i++) {
        mask |= 1 << (s1.charCodeAt(i) - 97);
        if (mask === FULL_MASK) break;
    }

    for (let j = 0; j < s2.length; j++) {
        if ((mask & (1 << (s2.charCodeAt(j) - 97))) !== 0) {
            return "YES";
        }
    }

    return "NO";
}

// Verification tests
console.log(twoStrings("and", "art"));     // Expected: "YES" ('a')
console.log(twoStrings("be", "cat"));      // Expected: "NO"
console.log(twoStrings("hello", "world")); // Expected: "YES" ('o', 'l')
console.log(twoStrings("hi", "world"));    // Expected: "NO"

module.exports = twoStrings;
