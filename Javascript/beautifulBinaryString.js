/**
 * Problem: Beautiful Binary String
 *
 * Alice considers a binary string `b` beautiful iff it does NOT contain the substring "010".
 * In one step, she can change a '0' to a '1' or vice versa.
 * Return the minimum number of steps needed to make `b` beautiful.
 *
 * Key Insight (Greedy Non-Overlapping Match / Right-End Flip):
 * 1. Scan `b` from left to right. Whenever we find "010" starting at index `i`:
 *    - Flipping `b[i + 2]` from '0' to '1' eliminates this "010" AND prevents any overlapping
 *      "010" that might start at `i + 2` (e.g., "01010" -> "01110" in just 1 move).
 *    - Because `b[i]`, `b[i + 1]`, and the flipped `b[i + 2]` ('1') cannot participate in any
 *      further "010" starting at `i + 1` ("11...") or `i + 2` ("1..."), we can jump directly
 *      to `i + 3` without mutating the string.
 * 2. Otherwise, advance `i` by 1.
 *
 * Time Complexity: O(n) - Single linear scan over `b` (n <= 100).
 * Space Complexity: O(1) - Constant auxiliary space with no string mutation.
 *
 * @param {string} b - Binary string of '0' and '1'
 * @returns {number} - Minimum number of bit flips required
 */
function beautifulBinaryString(b) {
    let moves = 0;
    let i = 0;

    while (i <= b.length - 3) {
        if (b[i] === '0' && b[i + 1] === '1' && b[i + 2] === '0') {
            moves++;
            i += 3;
        } else {
            i++;
        }
    }

    return moves;
}

// Verification tests
console.log(beautifulBinaryString("010"));        // Expected: 1
console.log(beautifulBinaryString("0101010"));    // Expected: 2
console.log(beautifulBinaryString("01100"));      // Expected: 0
console.log(beautifulBinaryString("0100101010")); // Expected: 3

module.exports = beautifulBinaryString;
