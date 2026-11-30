/**
 * Problem: Two Characters
 *
 * Given a string s, remove characters until the string is made up of any two alternating characters.
 * When choosing a character to remove, all instances of that character must be removed.
 * Determine the longest string possible that contains just two alternating letters.
 * If no such string can be formed, return 0.
 *
 * Key Insight:
 * 1. The alphabet size is at most 26 lowercase English characters (|Σ| <= 26).
 * 2. The number of pairs of distinct characters is at most C(26, 2) = 325.
 * 3. For each pair (c1, c2):
 *    - Filter the string s to keep only occurrences of c1 and c2.
 *    - Check if the filtered sequence strictly alternates (no two identical adjacent characters).
 *    - If valid, update the maximum length found.
 *
 * Time Complexity: O(|Σ|^2 * n) where |Σ| <= 26 and n <= 1000.
 *                  325 * 1000 = ~3.25 * 10^5 operations (executes in a few milliseconds).
 * Space Complexity: O(|Σ| + n) to store unique characters and filtered candidates.
 *
 * @param {string} s - Input string
 * @returns {number} - Length of the longest alternating string, or 0
 */
function alternate(s) {
    const uniqueChars = Array.from(new Set(s));
    let maxLength = 0;

    for (let i = 0; i < uniqueChars.length; i++) {
        for (let j = i + 1; j < uniqueChars.length; j++) {
            const c1 = uniqueChars[i];
            const c2 = uniqueChars[j];

            let length = 0;
            let lastChar = null;
            let isValid = true;

            for (let k = 0; k < s.length; k++) {
                const char = s[k];
                if (char === c1 || char === c2) {
                    if (char === lastChar) {
                        isValid = false;
                        break;
                    }
                    lastChar = char;
                    length++;
                }
            }

            if (isValid && length > 1) {
                maxLength = Math.max(maxLength, length);
            }
        }
    }

    return maxLength;
}

// Verification tests
console.log(alternate("abaacdabd"));    // Expected: 4 ("bdbd")
console.log(alternate("beabeefeab"));   // Expected: 5 ("babab")
console.log(alternate("asdcbsdcagfsdbgdfanfghbsfdab")); // Expected: 8
console.log(alternate("a"));            // Expected: 0 (needs two alternating characters)

module.exports = alternate;
