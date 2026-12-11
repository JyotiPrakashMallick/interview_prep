/**
 * Problem: Common Child
 *
 * Find the length of the longest string that can be formed as a subsequence
 * of both input strings. Characters may be deleted, but their order cannot change.
 *
 * Key Insight (Longest Common Subsequence):
 * Let dp[j] be the LCS length for the processed prefix of s1 and the first j
 * characters of s2. For each character of s1, update the row from left to right:
 * matching characters extend the previous diagonal; otherwise take the larger
 * of the value above and the value to the left. Keep only one row, and place
 * the shorter string on the columns to minimize memory.
 *
 * Time Complexity: O(|s1| * |s2|), with |s1|, |s2| <= 5000.
 * Space Complexity: O(min(|s1|, |s2|)).
 *
 * @param {string} s1 - First uppercase English string
 * @param {string} s2 - Second uppercase English string
 * @returns {number} - Length of their longest common subsequence
 */
function commonChild(s1, s2) {
    if (s2.length > s1.length) {
        [s1, s2] = [s2, s1];
    }

    const dp = new Int32Array(s2.length + 1);

    for (let i = 1; i <= s1.length; i++) {
        let diagonal = 0;

        for (let j = 1; j <= s2.length; j++) {
            const above = dp[j];

            if (s1.charCodeAt(i - 1) === s2.charCodeAt(j - 1)) {
                dp[j] = diagonal + 1;
            } else if (dp[j - 1] > dp[j]) {
                dp[j] = dp[j - 1];
            }

            diagonal = above;
        }
    }

    return dp[s2.length];
}

// Verification examples
console.log(commonChild("HARRY", "SALLY")); // Expected: 2
console.log(commonChild("AA", "BB"));      // Expected: 0
console.log(commonChild("SHINCHAN", "NOHARAAA")); // Expected: 3
console.log(commonChild("ABCDEF", "FBDAMN")); // Expected: 2

module.exports = commonChild;
