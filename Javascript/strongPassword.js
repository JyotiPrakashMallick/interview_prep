/**
 * Problem: Strong Password
 *
 * Louise needs to know the minimum number of characters she must add to make her password strong.
 * Criteria for a strong password:
 * 1. Length is at least 6.
 * 2. Contains at least one digit ('0'-'9').
 * 3. Contains at least one lowercase English character ('a'-'z').
 * 4. Contains at least one uppercase English character ('A'-'Z').
 * 5. Contains at least one special character from: "!@#$%^&*()-+"
 *
 * Key Insight:
 * - Count how many of the 4 character types are missing: `missingTypes`.
 * - Calculate how many characters are needed to reach length 6: `Math.max(0, 6 - n)`.
 * - Since adding a character to fulfill a missing type also increases the total length,
 *   the minimum characters to add is simply:
 *     result = Math.max(missingTypes, 6 - n)
 *
 * Time Complexity: O(n) - Single pass over the password of length n.
 * Space Complexity: O(1) - Constant auxiliary space.
 *
 * @param {number} n - The length of the password
 * @param {string} password - The password to test
 * @returns {number} - Minimum characters to add
 */
function minimumNumber(n, password) {
    const specialSet = new Set("!@#$%^&*()-+");

    let hasDigit = false;
    let hasLower = false;
    let hasUpper = false;
    let hasSpecial = false;

    for (let i = 0; i < n; i++) {
        const char = password[i];
        if (char >= '0' && char <= '9') {
            hasDigit = true;
        } else if (char >= 'a' && char <= 'z') {
            hasLower = true;
        } else if (char >= 'A' && char <= 'Z') {
            hasUpper = true;
        } else if (specialSet.has(char)) {
            hasSpecial = true;
        }
    }

    let missingTypes = 0;
    if (!hasDigit) missingTypes++;
    if (!hasLower) missingTypes++;
    if (!hasUpper) missingTypes++;
    if (!hasSpecial) missingTypes++;

    return Math.max(missingTypes, 6 - n);
}

// Verification tests
console.log(minimumNumber(5, "2bbbb")); // Expected: 2 (missing uppercase and special)
console.log(minimumNumber(5, "2bb#A")); // Expected: 1 (missing length >= 6)
console.log(minimumNumber(3, "Ab1"));   // Expected: 3 (missing special, length 3 -> needs 3 chars)
console.log(minimumNumber(11, "#HackerRank")); // Expected: 1 (missing digit)

module.exports = minimumNumber;
