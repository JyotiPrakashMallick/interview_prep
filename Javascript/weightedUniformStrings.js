/**
 * Problem: Weighted Uniform Strings
 *
 * Each lowercase English letter has a weight from 1 ('a') to 26 ('z').
 * A uniform string consists of a single character repeated one or more times.
 * Given a string s and an array of integer queries, return an array of "Yes" or "No"
 * indicating whether each query matches the weight of some uniform contiguous substring of s.
 *
 * Key Insight (Contiguous Run Accumulation + Hash Set):
 * 1. Scan s once from left to right, tracking `prevChar` and `currentWeight`.
 * 2. For each character `char`, its base weight is `char.charCodeAt(0) - 96`.
 * 3. If `char === prevChar`, extend the uniform run: `currentWeight += baseWeight`.
 *    Otherwise, start a new run: `prevChar = char`, `currentWeight = baseWeight`.
 * 4. Insert every `currentWeight` encountered into a `Set` `weights`.
 * 5. Answer each query in O(1) via `weights.has(q) ? "Yes" : "No"`.
 *
 * Time Complexity: O(|s| + |queries|) - Single pass over s and single pass over queries.
 * Space Complexity: O(|s| + |queries|) - Set stores at most |s| weights, plus the output array.
 *
 * @param {string} s - Input string of lowercase English letters
 * @param {number[]} queries - Array of target weights
 * @returns {string[]} - Array of "Yes" / "No" answers
 */
function weightedUniformStrings(s, queries) {
    const weights = new Set();
    let prevChar = "";
    let currentWeight = 0;

    for (let i = 0; i < s.length; i++) {
        const char = s[i];
        const baseWeight = char.charCodeAt(0) - 96;

        if (char === prevChar) {
            currentWeight += baseWeight;
        } else {
            prevChar = char;
            currentWeight = baseWeight;
        }

        weights.add(currentWeight);
    }

    return queries.map((q) => (weights.has(q) ? "Yes" : "No"));
}

// Verification tests
console.log(weightedUniformStrings("abbcccdddd", [1, 7, 5, 4, 15]));
// Expected: [ 'Yes', 'No', 'No', 'Yes', 'No' ]

console.log(weightedUniformStrings("abccddde", [1, 3, 12, 5, 9, 10]));
// Expected: [ 'Yes', 'Yes', 'Yes', 'Yes', 'No', 'No' ]

console.log(weightedUniformStrings("aaabbbbcccddd", [9, 7, 8, 12, 5]));
// Expected: [ 'Yes', 'No', 'Yes', 'Yes', 'No' ]

module.exports = weightedUniformStrings;
