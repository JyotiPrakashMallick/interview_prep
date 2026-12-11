/**
 * Problem: Sherlock and Anagrams
 *
 * Count unordered pairs of substrings of `s` that are anagrams of each other.
 * Substrings are identified by their start and end positions, so identical text
 * at different positions still forms distinct members of a pair.
 *
 * Key Insight (Frequency Signatures):
 * For each start position, extend the substring one character at a time while
 * maintaining its 26-letter frequency vector. Serialize that vector as a key.
 * If the same key has already appeared `k` times, the current substring forms
 * `k` new anagrammatic pairs with those earlier substrings.
 *
 * Time Complexity: O(n^2 * 26) = O(n^2), since each substring updates and
 * serializes a fixed 26-character frequency vector.
 * Space Complexity: O(n^2) distinct substring signatures in the worst case.
 *
 * @param {string} s - Input string of lowercase English letters
 * @returns {number} - Number of unordered anagrammatic substring pairs
 */
function sherlockAndAnagrams(s) {
    let pairs = 0;
    const signatureCounts = new Map();

    for (let start = 0; start < s.length; start++) {
        const freq = new Int32Array(26);

        for (let end = start; end < s.length; end++) {
            freq[s.charCodeAt(end) - 97]++;

            const signature = Array.from(freq).join(",");
            const seen = signatureCounts.get(signature) || 0;
            pairs += seen;
            signatureCounts.set(signature, seen + 1);
        }
    }

    return pairs;
}

// Verification examples
console.log(sherlockAndAnagrams("mom"));  // Expected: 2
console.log(sherlockAndAnagrams("abba")); // Expected: 4
console.log(sherlockAndAnagrams("abcd")); // Expected: 0

module.exports = sherlockAndAnagrams;
