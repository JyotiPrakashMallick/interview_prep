/**
 * Problem: Gemstones
 *
 * Given an array of strings `arr`, where each string represents the minerals embedded in a rock
 * (lowercase English letters 'a'-'z'), a mineral is a "gemstone" if it occurs at least once
 * in EVERY rock in the collection. Return the number of types of gemstones.
 *
 * Key Insight (26-Bit Bitmask Intersection):
 * 1. Since there are only 26 lowercase letters, each rock's unique set of minerals fits
 *    in a single 32-bit integer bitmask: bit `charCode - 97` is 1 iff that mineral is present.
 * 2. Duplicate minerals within the same rock naturally collapse via bitwise OR (`|=`).
 * 3. Start with `commonMask = (1 << 26) - 1` (all 26 minerals active) and intersect each rock's
 *    mask using bitwise AND (`commonMask &= rockMask`).
 *    - Early exit with `0` if `commonMask === 0` at any point.
 * 4. Count the surviving 1-bits in `commonMask` using Brian Kernighan's algorithm (`mask &= mask - 1`).
 *
 * Time Complexity: O(N * L) where N = arr.length (N <= 100) and L = average string length (L <= 100).
 * Space Complexity: O(1) - Only integer bitmasks are used, with zero Set/Array allocations.
 *
 * @param {string[]} arr - Array of mineral strings
 * @returns {number} - Number of gemstone types found across all rocks
 */
function gemstones(arr) {
    if (!arr || arr.length === 0) return 0;

    let commonMask = (1 << 26) - 1;

    for (let i = 0; i < arr.length; i++) {
        const rock = arr[i];
        let rockMask = 0;

        for (let j = 0; j < rock.length; j++) {
            rockMask |= 1 << (rock.charCodeAt(j) - 97);
        }

        commonMask &= rockMask;
        if (commonMask === 0) return 0;
    }

    // Brian Kernighan's popcount: clears the lowest set bit in each iteration
    let count = 0;
    while (commonMask > 0) {
        commonMask &= commonMask - 1;
        count++;
    }

    return count;
}

// Verification tests
console.log(gemstones(["abc", "abc", "bc"]));            // Expected: 2 ('b', 'c')
console.log(gemstones(["abcdde", "baccd", "eeabg"]));    // Expected: 2 ('a', 'b')
console.log(gemstones(["basdfj", "asdlkjfdjsa", "bnafvfnsd", "oafhdlasd"])); // Expected: 4 ('a','d','f','s')
console.log(gemstones(["abc", "def"]));                  // Expected: 0

module.exports = gemstones;
