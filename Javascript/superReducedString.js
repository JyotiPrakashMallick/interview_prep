/**
 * Problem: Super Reduced String
 *
 * Reduce a string of lowercase English characters by repeatedly removing matching
 * adjacent pairs of characters until no more adjacent identical pairs exist.
 * If the resulting string is empty, return 'Empty String'.
 *
 * Key Insight (Stack-based Pair Cancellation):
 * 1. An iterative string search and splice approach could take O(n^2) time in the worst case.
 * 2. Using a Stack allows us to evaluate adjacent pairs in a single pass O(n):
 *    - For each character in the string:
 *      - If the stack is non-empty and its top element matches the current character,
 *        we pop the top element (the adjacent pair cancels out).
 *      - Otherwise, we push the current character onto the stack.
 * 3. After iterating through all characters:
 *    - If the stack is empty, return "Empty String".
 *    - Otherwise, join the stack into the final reduced string.
 *
 * Time Complexity: O(n) - Single pass where each character is pushed and popped at most once.
 * Space Complexity: O(n) - Stack stores at most n characters.
 *
 * @param {string} s - Input string
 * @returns {string} - Reduced string or 'Empty String'
 */
function superReducedString(s) {
    const stack = [];

    for (let i = 0; i < s.length; i++) {
        const char = s[i];
        if (stack.length > 0 && stack[stack.length - 1] === char) {
            stack.pop();
        } else {
            stack.push(char);
        }
    }

    return stack.length === 0 ? 'Empty String' : stack.join('');
}

// Verification tests
console.log(superReducedString("aab"));         // Expected: "b"
console.log(superReducedString("abba"));        // Expected: "Empty String"
console.log(superReducedString("aaabccddd"));   // Expected: "abd"
console.log(superReducedString("baab"));        // Expected: "Empty String"
console.log(superReducedString("aa"));          // Expected: "Empty String"

module.exports = superReducedString;
