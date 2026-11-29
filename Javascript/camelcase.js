/**
 * Problem: CamelCase
 *
 * Given a string s representing a sequence of words concatenated in CamelCase:
 * - The first word consists entirely of lowercase English letters.
 * - Each subsequent word begins with an uppercase letter [A-Z] followed by lowercase letters.
 * Determine and return the total number of words in s.
 *
 * Key Insight:
 * - If the string is non-empty, it starts with 1 word.
 * - Every subsequent word starts with an uppercase English character ('A' through 'Z').
 * - Therefore, total words = 1 + (number of uppercase characters).
 *
 * Time Complexity: O(n) - Single pass over the string of length n.
 * Space Complexity: O(1) - Constant auxiliary space.
 *
 * @param {string} s - The string to analyze
 * @returns {number} - Total number of words
 */
function camelcase(s) {
    if (!s || s.length === 0) return 0;

    let wordCount = 1;

    for (let i = 0; i < s.length; i++) {
        const char = s[i];
        if (char >= 'A' && char <= 'Z') {
            wordCount++;
        }
    }

    return wordCount;
}

// Verification tests
console.log(camelcase("oneTwoThree"));          // Expected: 3
console.log(camelcase("saveChangesInTheEditor")); // Expected: 5
console.log(camelcase("helloworld"));           // Expected: 1

module.exports = camelcase;
