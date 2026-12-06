# Anagram

## Problem Overview

Two words are **anagrams** of one another if their letters can be rearranged to form each other. Given a string $s$, split it into two contiguous substrings of equal length and determine the **minimum number of characters to change** so that the two halves become anagrams. If $s$ cannot be split into equal halves, return `-1`.

### Constraints
- $1 \le q \le 100$
- $1 \le |s| \le 10^4$
- $s$ consists only of lowercase characters `ascii[a-z]`.

### Examples
- $s = \text{"abccde"}$ $\to$ `"abc"` and `"cde"`; change `'a'`, `'b'` to `'d'`, `'e'` $\to$ **2** changes.
- $s = \text{"aaabbb"}$ $\to$ `"aaa"` and `"bbb"` $\to$ **3** changes.
- $s = \text{"abc"}$ $\to$ odd length, cannot split equally $\to$ **-1**.
- $s = \text{"xyyx"}$ $\to$ `"xy"` and `"yx"` are already anagrams $\to$ **0** changes.

---

## Visual Intuition: Fixed 26-Bucket Frequency Cancellation

1. **Odd-Length Guard**: If $|s| \bmod 2 \ne 0$, splitting into equal halves is impossible $\to$ return `-1`.
2. **Count First Half**: Record the frequency of every character in $s[0 \dots n/2 - 1]$ using a fixed $26$-slot array `freq`.
3. **Cancel with Second Half**: Traverse $s[n/2 \dots n - 1]$:
   - If `freq[c] > 0`, decrement `freq[c]` (that character is already matched).
   - Otherwise (`freq[c] === 0`), this character is unmatched in the first half, so increment `changes`.

Because both halves have equal length, the total unmatched characters in the second half equals the exact minimum number of replacements needed.

![Anagram Diagram](../assets/anagram.svg)

---

## Flowchart

```mermaid
flowchart TD
    Start(["Start anagram(s)"]) --> Odd{"s.length % 2 !== 0?"}
    Odd -- Yes --> RetNeg["Return -1"]
    Odd -- No --> CountFirst["Count freq[0..25] for s[0 .. mid - 1]"]
    CountFirst --> Init["changes = 0, i = mid"]
    Init --> Loop{"i < s.length?"}
    Loop -- Yes --> HasMatch{"freq[idx] > 0?"}
    HasMatch -- Yes --> Dec["freq[idx]--"]
    HasMatch -- No --> Inc["changes++"]
    Dec --> Next["i++"]
    Inc --> Next
    Next --> Loop
    Loop -- No --> RetChanges["Return changes"]
    RetNeg --> End(["End"])
    RetChanges --> End
```

---

## Complexity Analysis

- **Time Complexity**: $\mathcal{O}(n)$
  - Each character in $s$ is processed once across the two half-string loops ($n \le 10^4$).
- **Space Complexity**: $\mathcal{O}(1)$
  - Uses a fixed `Int32Array(26)` for lowercase letters `'a'`–`'z'`, without slicing strings.

---

## JavaScript Solution

- View the implementation: [anagram.js](../Javascript/anagram.js)
