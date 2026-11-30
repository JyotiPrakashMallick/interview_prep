/**
 * Problem: Caesar Cipher
 *
 * Julius Caesar protected confidential information by shifting each letter
 * by a given rotation factor k.
 * - If the shift exceeds 'z' (or 'Z'), wrap around to the beginning of the alphabet.
 * - Maintain case (lowercase remains lowercase, uppercase remains uppercase).
 * - Non-alphabetical characters (digits, symbols, punctuation, hyphens) remain unencrypted.
 *
 * Key Insight:
 * 1. Reduce k modulo 26 (`k = k % 26`) since rotating by 26 yields the identical alphabet.
 * 2. For lowercase letters ('a' - 'z'):
 *    newChar = String.fromCharCode(((code - 97 + shift) % 26) + 97)
 * 3. For uppercase letters ('A' - 'Z'):
 *    newChar = String.fromCharCode(((code - 65 + shift) % 26) + 65)
 * 4. All other characters remain untouched.
 *
 * Time Complexity: O(n) - Single pass over the string of length n.
 * Space Complexity: O(n) - For storing the output character array / string.
 *
 * @param {string} s - The cleartext string
 * @param {number} k - The alphabet rotation factor
 * @returns {string} - The encrypted string
 */
function caesarCipher(s, k) {
    const shift = k % 26;
    const result = [];

    for (let i = 0; i < s.length; i++) {
        const code = s.charCodeAt(i);

        // Lowercase letters: 'a' (97) to 'z' (122)
        if (code >= 97 && code <= 122) {
            result.push(String.fromCharCode(((code - 97 + shift) % 26) + 97));
        }
        // Uppercase letters: 'A' (65) to 'Z' (90)
        else if (code >= 65 && code <= 90) {
            result.push(String.fromCharCode(((code - 65 + shift) % 26) + 65));
        }
        // Symbols, numbers, hyphens, spaces
        else {
            result.push(s[i]);
        }
    }

    return result.join('');
}

// Verification tests
console.log(caesarCipher("middle-Outz", 2));
// Expected: "okffng-Qwvb"

console.log(caesarCipher("There's-a-starman-waiting-in-the-sky", 3));
// Expected: "Wkhuh'v-d-vwdupdq-zdlwlqj-lq-wkh-vnb"

console.log(caesarCipher("Always-Look-on-the-Bright-Side-of-Life", 5));
// Expected: "Fqbfdx-Qttp-ts-ymj-Gwnlmy-Xnij-tk-Qnkj"

module.exports = caesarCipher;
