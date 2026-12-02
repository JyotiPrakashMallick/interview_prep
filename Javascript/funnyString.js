/**
 * Problem: Funny String
 *
 * Determine whether a string s is "Funny" or "Not Funny".
 * A string s is funny if the sequence of absolute ASCII differences between adjacent
 * characters in s is identical to that of its reverse r.
 *
 * Key Insight (In-Place Palindromic Difference Check):
 * 1. Reversing s simply reverses the list of adjacent ASCII differences.
 * 2. Therefore, s is funny iff the adjacent difference sequence is a palindrome:
 *      |s[i] - s[i - 1]| === |s[n - i] - s[n - 1 - i]|
 * 3. We do not need to allocate a reversed string or difference arrays.
 *    Comparing mirrored pairs from both ends up to floor(n / 2) checks every pair
 *    in O(1) space and returns "Not Funny" on the first mismatch.
 *
 * Time Complexity: O(n) - At most floor(n / 2) comparisons where n = s.length (n <= 10000).
 * Space Complexity: O(1) - Constant auxiliary space.
 *
 * @param {string} s - The string to test
 * @returns {string} - "Funny" or "Not Funny"
 */
function funnyString(s) {
    const n = s.length;
    const half = Math.floor(n / 2);

    for (let i = 1; i <= half; i++) {
        const leftDiff = Math.abs(s.charCodeAt(i) - s.charCodeAt(i - 1));
        const rightDiff = Math.abs(s.charCodeAt(n - i) - s.charCodeAt(n - 1 - i));

        if (leftDiff !== rightDiff) {
            return "Not Funny";
        }
    }

    return "Funny";
}

// Verification tests
console.log(funnyString("lmnop")); // Expected: "Funny"
console.log(funnyString("acxz"));  // Expected: "Funny"
console.log(funnyString("bcxz"));  // Expected: "Not Funny"
console.log(funnyString("ivvkxq")); // Expected: "Not Funny"
console.log(funnyString("ivvkx"));  // Expected: "Not Funny"

module.exports = funnyString;
