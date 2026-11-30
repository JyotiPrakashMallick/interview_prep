/**
 * Problem: Mars Exploration
 *
 * A space explorer's ship crashed on Mars and sends a sequence of repeated SOS messages ("SOSSOS...").
 * Letters in transit are altered by cosmic radiation.
 * Given the received signal string s (where length is a multiple of 3),
 * determine how many characters have been altered.
 *
 * Key Insight:
 * - The original signal is composed entirely of 3-character blocks: "SOS".
 * - For any index i in the string s:
 *   - If i % 3 === 0, the expected character is 'S'.
 *   - If i % 3 === 1, the expected character is 'O'.
 *   - If i % 3 === 2, the expected character is 'S'.
 * - We simply compare each character s[i] to its expected character "SOS"[i % 3]
 *   and count the mismatches.
 *
 * Time Complexity: O(n) - Single pass over the string of length n (n <= 99).
 * Space Complexity: O(1) - Constant auxiliary space.
 *
 * @param {string} s - The received signal string
 * @returns {number} - Number of altered characters
 */
function marsExploration(s) {
    const target = "SOS";
    let alteredCount = 0;

    for (let i = 0; i < s.length; i++) {
        if (s[i] !== target[i % 3]) {
            alteredCount++;
        }
    }

    return alteredCount;
}

// Verification tests
console.log(marsExploration("SOSTOT"));          // Expected: 2 (changed: 'T' at pos 3, 'T' at pos 5)
console.log(marsExploration("SOSSPSSQSSOR"));    // Expected: 3 ('P' at 4, 'Q' at 7, 'R' at 11)
console.log(marsExploration("SOSSOSSOS"));       // Expected: 0

module.exports = marsExploration;
