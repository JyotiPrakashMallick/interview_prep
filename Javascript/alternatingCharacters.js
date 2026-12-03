/**
 * Problem: Alternating Characters
 *
 * Given a string s containing only characters 'A' and 'B', determine the minimum number
 * of deletions required so that there are no matching adjacent characters.
 *
 * Key Insight (Greedy Run Collapsing):
 * 1. To avoid adjacent identical characters, every contiguous block of k identical characters
 *    must be reduced to 1 character—requiring exactly (k - 1) deletions.
 * 2. Notice that deleting any (k - 1) copies from a run leaves the exact same single character,
 *    and runs are already separated by the opposite character ('A' vs 'B'), so merging two
 *    runs by deleting everything in between can only increase deletions.
 * 3. Therefore, the minimum deletions equals the count of indices i (1 <= i < s.length)
 *    where s[i] === s[i - 1].
 *
 * Time Complexity: O(n) - Single linear pass over s (n <= 10^5).
 * Space Complexity: O(1) - Only a single counter variable is used.
 *
 * @param {string} s - Input string of 'A' and 'B' characters
 * @returns {number} - Minimum number of required deletions
 */
function alternatingCharacters(s) {
    let deletions = 0;

    for (let i = 1; i < s.length; i++) {
        if (s[i] === s[i - 1]) {
            deletions++;
        }
    }

    return deletions;
}

// Verification tests
console.log(alternatingCharacters("AABAAB"));   // Expected: 2
console.log(alternatingCharacters("AAAA"));     // Expected: 3
console.log(alternatingCharacters("BBBBB"));    // Expected: 4
console.log(alternatingCharacters("ABABABAB")); // Expected: 0
console.log(alternatingCharacters("BABABA"));   // Expected: 0
console.log(alternatingCharacters("AAABBB"));   // Expected: 4

module.exports = alternatingCharacters;
