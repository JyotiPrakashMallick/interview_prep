/**
 * Problem: Making Anagrams
 *
 * Given two strings `s1` and `s2` (which may have different lengths), determine the
 * minimum number of character deletions required to make `s1` and `s2` anagrams of each other.
 * Characters may be deleted from either string.
 *
 * Key Insight (26-Bucket Symmetric Frequency Difference):
 * 1. Two strings are anagrams iff every letter 'a'..'z' appears with identical frequency in both.
 * 2. Track the net character balance in a fixed `Int32Array(26)` array `diff`:
 *    - Increment `diff[code - 97]` for every character in `s1`.
 *    - Decrement `diff[code - 97]` for every character in `s2`.
 * 3. For each letter bucket `k`:
 *    - If `diff[k] > 0`, `s1` has `diff[k]` extra copies that must be deleted from `s1`.
 *    - If `diff[k] < 0`, `s2` has `-diff[k]` extra copies that must be deleted from `s2`.
 *    - Summing `Math.abs(diff[k])` across all 26 buckets yields the exact minimum deletions.
 *
 * Time Complexity: O(|s1| + |s2|) - Single pass over each string plus a fixed 26-step sum.
 * Space Complexity: O(1) - Fixed 26-element `Int32Array`.
 *
 * @param {string} s1 - First string
 * @param {string} s2 - Second string
 * @returns {number} - Minimum number of deletions needed
 */
function makingAnagrams(s1, s2) {
    const diff = new Int32Array(26);

    for (let i = 0; i < s1.length; i++) {
        diff[s1.charCodeAt(i) - 97]++;
    }

    for (let i = 0; i < s2.length; i++) {
        diff[s2.charCodeAt(i) - 97]--;
    }

    let deletions = 0;
    for (let k = 0; k < 26; k++) {
        deletions += Math.abs(diff[k]);
    }

    return deletions;
}

// Verification tests
console.log(makingAnagrams("abc", "amnop"));   // Expected: 6 (delete 'bc' and 'mnop')
console.log(makingAnagrams("cde", "abc"));     // Expected: 4 (delete 'de' and 'ab')
console.log(makingAnagrams("absdjkuhvahs", "ajfpiuahs")); // Expected: 9
console.log(makingAnagrams("bacdc", "dcbac")); // Expected: 0

module.exports = makingAnagrams;
