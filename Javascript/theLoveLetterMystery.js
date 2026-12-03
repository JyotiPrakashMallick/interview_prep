/**
 * Problem: The Love-Letter Mystery
 *
 * Convert a lowercase English string s into a palindrome using the minimum number of operations.
 * In one operation, you can reduce the value of a single letter by 1 (e.g., 'd' -> 'c'),
 * down to 'a'. Increasing a letter's value is not allowed.
 *
 * Key Insight (Independent Mirrored Pair Reduction):
 * 1. Each mirrored pair (s[left], s[right]) is completely independent of all other pairs.
 * 2. Because only reductions are permitted, both characters in the pair can meet at any character
 *    <= min(s[left], s[right]).
 * 3. Choosing target = min(s[left], s[right]) strictly minimizes operations for that pair:
 *    we leave the smaller character untouched (0 ops) and reduce the larger character down to it
 *    in exactly |s.charCodeAt(left) - s.charCodeAt(right)| operations.
 *
 * Time Complexity: O(n) - Two pointers scan inward for floor(n / 2) steps (n <= 10^4).
 * Space Complexity: O(1) - Constant auxiliary space.
 *
 * @param {string} s - Input string of lowercase English letters
 * @returns {number} - Minimum number of reduction operations to form a palindrome
 */
function theLoveLetterMystery(s) {
    let operations = 0;
    let left = 0;
    let right = s.length - 1;

    while (left < right) {
        operations += Math.abs(s.charCodeAt(left) - s.charCodeAt(right));
        left++;
        right--;
    }

    return operations;
}

// Verification tests
console.log(theLoveLetterMystery("cde"));    // Expected: 2 (cde -> cdd -> cdc)
console.log(theLoveLetterMystery("abc"));    // Expected: 2 (abc -> abb -> aba)
console.log(theLoveLetterMystery("abcba"));  // Expected: 0 (already a palindrome)
console.log(theLoveLetterMystery("abcd"));   // Expected: 4 (abcd -> abca -> abba)
console.log(theLoveLetterMystery("cba"));    // Expected: 2 (cba -> bba -> aba)

module.exports = theLoveLetterMystery;
