/**
 * Problem: HackerRank in a String!
 *
 * We say that a string contains the word "hackerrank" if a subsequence
 * of its characters spells the word "hackerrank".
 * A subsequence maintains the order of characters.
 * Return "YES" if s contains "hackerrank", otherwise return "NO".
 *
 * Key Insight (Greedy Subsequence Match):
 * - Target word: "hackerrank" (length 10).
 * - Maintain a pointer `targetIdx` tracking which character of "hackerrank" we need next.
 * - Iterate through string s:
 *   - Whenever s[i] === target[targetIdx], increment targetIdx.
 *   - If targetIdx reaches target.length, we found all characters in proper order -> return "YES".
 * - If the loop finishes and targetIdx < target.length -> return "NO".
 *
 * Time Complexity: O(n) where n is length of s (n <= 10^4). Can terminate early as soon as matched.
 * Space Complexity: O(1) constant auxiliary space.
 *
 * @param {string} s - Input string
 * @returns {string} - "YES" or "NO"
 */
function hackerrankInString(s) {
    const target = "hackerrank";
    let targetIdx = 0;

    for (let i = 0; i < s.length; i++) {
        if (s[i] === target[targetIdx]) {
            targetIdx++;
            if (targetIdx === target.length) {
                return "YES";
            }
        }
    }

    return "NO";
}

// Verification tests
console.log(hackerrankInString("haacckkerrannkk")); // Expected: "YES"
console.log(hackerrankInString("haacckkerannk"));   // Expected: "NO" (missing second 'r')
console.log(hackerrankInString("hccaakkerrannkk")); // Expected: "NO" (no 'c' after 'a')
console.log(hackerrankInString("hereiamstackerrank")); // Expected: "YES"
console.log(hackerrankInString("hackerworld"));      // Expected: "NO"

module.exports = hackerrankInString;
