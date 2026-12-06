/**
 * Problem: Anagram
 *
 * Given a string `s` of lowercase English letters, split it into two contiguous substrings
 * of equal length. Return the minimum number of characters to change to make the two
 * substrings anagrams of one another, or -1 if `s` cannot be split into equal halves.
 *
 * Key Insight (26-Bucket Frequency Cancellation):
 * 1. If `s.length` is odd, it is impossible to split into two equal-length halves -> return -1.
 * 2. Let `mid = s.length / 2`. Count character frequencies of the first half `s[0 .. mid - 1]`
 *    inside a fixed `Int32Array(26)`.
 * 3. Scan the second half `s[mid .. s.length - 1]`:
 *    - If `freq[idx] > 0`, that character already has an available match in the first half -> decrement `freq[idx]`.
 *    - Otherwise, this character has no match in the first half and must be replaced -> increment `changes`.
 *
 * Time Complexity: O(n) - Single linear scan across the two halves of `s` (n <= 10^4).
 * Space Complexity: O(1) - Fixed 26-element `Int32Array` regardless of input size.
 *
 * @param {string} s - Input string of lowercase English letters
 * @returns {number} - Minimum number of character changes, or -1
 */
function anagram(s) {
    if (s.length % 2 !== 0) {
        return -1;
    }

    const mid = s.length / 2;
    const freq = new Int32Array(26);

    for (let i = 0; i < mid; i++) {
        freq[s.charCodeAt(i) - 97]++;
    }

    let changes = 0;
    for (let i = mid; i < s.length; i++) {
        const idx = s.charCodeAt(i) - 97;
        if (freq[idx] > 0) {
            freq[idx]--;
        } else {
            changes++;
        }
    }

    return changes;
}

// Verification tests
console.log(anagram("abccde")); // Expected: 2
console.log(anagram("aaabbb")); // Expected: 3
console.log(anagram("ab"));     // Expected: 1
console.log(anagram("abc"));    // Expected: -1 (odd length)
console.log(anagram("mnop"));   // Expected: 2
console.log(anagram("xyyx"));   // Expected: 0
console.log(anagram("xaxbbbxx")); // Expected: 1 ("xaxb" vs "bbxx")

module.exports = anagram;
