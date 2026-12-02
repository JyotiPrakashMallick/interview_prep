/**
 * Problem: Separate the Numbers
 *
 * A numeric string s is beautiful if it can be split into a sequence of two or more
 * positive integers a[1], a[2], ..., a[n] such that:
 * 1. a[i] - a[i - 1] = 1 for all 1 < i <= n.
 * 2. No element contains a leading zero.
 * 3. Sequence order cannot be rearranged.
 *
 * Print "YES x" (where x is the smallest valid starting integer) or "NO".
 *
 * Key Insight (Prefix Length Enumeration with BigInt):
 * 1. A beautiful sequence is uniquely determined by its first number x.
 * 2. Since the sequence must contain at least 2 numbers, the first number can have at most
 *    floor(s.length / 2) digits.
 * 3. If s.length < 2 or s[0] === '0', no valid split exists -> print "NO".
 * 4. Try each initial length `len` from 1 to floor(s.length / 2) in increasing order:
 *    - Parse `first = BigInt(s.slice(0, len))` (BigInt prevents overflow for up to 16-digit prefixes).
 *    - Step through `s` verifying that each subsequent slice matches `(first + 1n)`, `(first + 2n)`, etc.
 *    - Because `len` increases strictly and there are no leading zeros, the first match found
 *      is guaranteed to have the smallest starting value x.
 *
 * Time Complexity: O(n^2) where n = s.length (n <= 32, so <= ~512 character comparisons).
 * Space Complexity: O(n) for slicing/converting numbers to strings.
 *
 * @param {string} s - Numeric string to evaluate
 * @returns {void}
 */
function separateNumbers(s) {
    if (s.length < 2 || s[0] === '0') {
        console.log("NO");
        return;
    }

    const maxLen = Math.floor(s.length / 2);

    for (let len = 1; len <= maxLen; len++) {
        const first = BigInt(s.slice(0, len));
        let next = first + 1n;
        let pos = len;

        while (pos < s.length) {
            const nextStr = next.toString();
            if (!s.startsWith(nextStr, pos)) {
                break;
            }
            pos += nextStr.length;
            next += 1n;
        }

        if (pos === s.length) {
            console.log(`YES ${first}`);
            return;
        }
    }

    console.log("NO");
}

// Verification tests
separateNumbers("1234");              // Expected: YES 1
separateNumbers("91011");             // Expected: YES 9
separateNumbers("99100");             // Expected: YES 99
separateNumbers("101103");            // Expected: NO
separateNumbers("010203");            // Expected: NO
separateNumbers("13");                // Expected: NO
separateNumbers("1");                 // Expected: NO
separateNumbers("99910001001");       // Expected: YES 999
separateNumbers("90071992547409929007199254740993"); // Expected: YES 9007199254740992 (BigInt check)

module.exports = separateNumbers;
