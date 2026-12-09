/**
 * Problem: Highest Value Palindrome
 *
 * Given an n-digit numeric string `s` and a maximum number of digit changes `k`,
 * alter at most `k` digits (preserving length, including leading zeros) to produce
 * the largest possible palindromic numeric string. If impossible, return "-1".
 *
 * Key Insight (Two-Pass Greedy Strategy):
 * 1. Pass 1 — Minimum Repair:
 *    - Scan pairs `(i, n - 1 - i)` from `0` to `floor(n / 2) - 1`.
 *    - Whenever `arr[i] !== arr[j]`, replace the smaller digit with `max(arr[i], arr[j])`,
 *      mark `changed[i] = 1`, and decrement `k`.
 *    - If `k < 0` at any point, forming a palindrome is impossible -> return "-1".
 * 2. Pass 2 — Greedy Outside-In Maximization to '9':
 *    - Scan pairs from `0` to `floor(n / 2) - 1` (highest place value first).
 *    - If `arr[i] !== '9'`:
 *      - Upgrading both sides to `'9'` costs 1 extra change if `changed[i] === 1`
 *        (because 1 change was already spent on that pair in Pass 1) or 2 extra changes if `changed[i] === 0`.
 *      - If remaining `k >= needed`, upgrade both to `'9'` and subtract `needed` from `k`.
 *    - Finally, if `n` is odd and `k >= 1`, upgrade the center digit `arr[floor(n / 2)]` to `'9'`.
 *
 * Time Complexity: O(n) - Two linear passes over `s` (n <= 10^5).
 * Space Complexity: O(n) - Mutable character array and `Uint8Array` of change flags.
 *
 * @param {string} s - Numeric string of length n
 * @param {number} n - Length of string s
 * @param {number} k - Maximum allowed digit changes
 * @returns {string} - Highest value palindrome or "-1"
 */
function highestValuePalindrome(s, n, k) {
    const arr = s.split("");
    const half = Math.floor(n / 2);
    const changed = new Uint8Array(half);

    // Pass 1: Repair mismatches with minimum changes
    for (let i = 0; i < half; i++) {
        const j = n - 1 - i;
        if (arr[i] !== arr[j]) {
            const maxDigit = arr[i] > arr[j] ? arr[i] : arr[j];
            arr[i] = maxDigit;
            arr[j] = maxDigit;
            changed[i] = 1;
            k--;
            if (k < 0) {
                return "-1";
            }
        }
    }

    // Pass 2: Spend remaining budget outside-in to maximize digits to '9'
    for (let i = 0; i < half; i++) {
        if (k <= 0) break;
        if (arr[i] === "9") continue;

        const needed = changed[i] === 1 ? 1 : 2;
        if (k >= needed) {
            arr[i] = "9";
            arr[n - 1 - i] = "9";
            k -= needed;
        }
    }

    // Upgrade middle digit if length is odd and budget remains
    if (n % 2 === 1 && k >= 1) {
        arr[half] = "9";
    }

    return arr.join("");
}

// Verification tests
console.log(highestValuePalindrome("1231", 4, 3));   // Expected: "9339"
console.log(highestValuePalindrome("12321", 5, 1));  // Expected: "12921"
console.log(highestValuePalindrome("3943", 4, 1));   // Expected: "3993"
console.log(highestValuePalindrome("092282", 6, 3)); // Expected: "992299"
console.log(highestValuePalindrome("0011", 4, 1));   // Expected: "-1"

module.exports = highestValuePalindrome;
