/**
 * Problem: Palindrome Index
 *
 * Given a string `s` of lowercase letters ('a'-'z'), determine the index of a single
 * character that can be removed to make `s` a palindrome.
 * If `s` is already a palindrome or no single removal can make it one, return -1.
 *
 * Key Insight (Two-Pointer First-Mismatch Branching):
 * 1. Scan inward from both ends (`left = 0`, `right = s.length - 1`) while `s[left] === s[right]`.
 * 2. If the pointers meet without any mismatch, `s` is already a palindrome -> return -1.
 * 3. On the first mismatch (`s[left] !== s[right]`):
 *    - Since all outer characters `(0..left-1)` and `(right+1..n-1)` already match symmetrically,
 *      the only two possible characters whose removal could fix `s[left] !== s[right]` are
 *      `s[left]` or `s[right]`.
 *    - Check whether `s[left + 1 .. right]` is a palindrome; if so, return `left`.
 *    - Otherwise check whether `s[left .. right - 1]` is a palindrome; if so, return `right`.
 *    - If neither substring is a palindrome, no single deletion works -> return -1.
 *
 * Time Complexity: O(n) - Outer scan + at most two linear substring checks (n <= 10^5 + 5).
 * Space Complexity: O(1) - All checks operate directly via indices without slicing strings.
 *
 * @param {string} s - Input string to analyze
 * @returns {number} - Index of the character to remove, or -1
 */
function isPalindromeRange(s, left, right) {
    while (left < right) {
        if (s[left] !== s[right]) {
            return false;
        }
        left++;
        right--;
    }
    return true;
}

function palindromeIndex(s) {
    let left = 0;
    let right = s.length - 1;

    while (left < right) {
        if (s[left] !== s[right]) {
            if (isPalindromeRange(s, left + 1, right)) {
                return left;
            }
            if (isPalindromeRange(s, left, right - 1)) {
                return right;
            }
            return -1;
        }
        left++;
        right--;
    }

    return -1;
}

// Verification tests
console.log(palindromeIndex("bcbc"));  // Expected: 0 (or 3)
console.log(palindromeIndex("aaab"));  // Expected: 3
console.log(palindromeIndex("baa"));   // Expected: 0
console.log(palindromeIndex("aaa"));   // Expected: -1 (already a palindrome)
console.log(palindromeIndex("abcde")); // Expected: -1 (no single removal works)

module.exports = palindromeIndex;
