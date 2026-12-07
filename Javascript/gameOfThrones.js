/**
 * Problem: Game of Thrones - I
 *
 * Given a string `s` of lowercase English letters ('a'-'z'), determine whether
 * its characters can be rearranged to form a palindrome.
 * Return "YES" if possible, otherwise return "NO".
 *
 * Key Insight (XOR Parity Bitmask):
 * 1. A string can be rearranged into a palindrome iff at most ONE distinct character
 *    has an odd frequency (every even-count character splits symmetrically across both halves,
 *    and at most one odd-count character can place its extra copy in the center).
 * 2. Because only the parity (even vs odd) of each of the 26 letters matters, we toggle
 *    bit `charCode - 97` in a single 32-bit integer `oddMask` via XOR (`^=`).
 * 3. After scanning `s`, `oddMask` has at most 1 set bit iff `(oddMask & (oddMask - 1)) === 0`.
 *    (True when `oddMask === 0` or when `oddMask` is a power of 2.)
 *
 * Time Complexity: O(n) - Single linear pass over `s` (n <= 10^5).
 * Space Complexity: O(1) - Only a single integer bitmask is used.
 *
 * @param {string} s - Input string of lowercase English letters
 * @returns {string} - "YES" or "NO"
 */
function gameOfThrones(s) {
    let oddMask = 0;

    for (let i = 0; i < s.length; i++) {
        oddMask ^= 1 << (s.charCodeAt(i) - 97);
    }

    return (oddMask & (oddMask - 1)) === 0 ? "YES" : "NO";
}

// Verification tests
console.log(gameOfThrones("aabbccdd"));            // Expected: "YES"
console.log(gameOfThrones("aaabbbb"));             // Expected: "YES" (bbaaabb)
console.log(gameOfThrones("cdefghmnopqrstuvw"));   // Expected: "NO"
console.log(gameOfThrones("cdcdcdcdeeeef"));       // Expected: "YES"

module.exports = gameOfThrones;
