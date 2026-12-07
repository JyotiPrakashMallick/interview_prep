# Game of Thrones - I

## Problem Overview

King Robert needs a key that is an **anagram of a palindrome**. Given a string $s$ of lowercase English letters, determine whether its characters can be rearranged into a palindrome.
- Return `"YES"` if a palindromic permutation exists.
- Otherwise, return `"NO"`.

### Constraints
- $1 \le |s| \le 10^5$
- $s$ contains only lowercase letters in the range `ascii[a..z]`.

### Examples
- $s = \text{"aabbccdd"}$ $\to$ `"abcddcba"` $\to$ `"YES"`.
- $s = \text{"aaabbbb"}$ $\to$ `"bbaaabb"` $\to$ `"YES"`.
- $s = \text{"cdefghmnopqrstuvw"}$ $\to$ $17$ letters with odd counts $\to$ `"NO"`.
- $s = \text{"cdcdcdcdeeeef"}$ $\to$ only `'f'` has an odd count $\to$ `"YES"`.

---

## Visual Intuition: XOR Parity Bitmask

A string can be rearranged into a palindrome **if and only if at most one character appears an odd number of times**:
- Every character occurring an even number of times can be placed symmetrically on the left and right halves.
- At most one character occurring an odd number of times can place its leftover single copy at the exact center.

Since only each letter's **parity** (`even = 0`, `odd = 1`) matters, we pack all $26$ parities into a single 32-bit integer `oddMask`:
1. For each character, toggle its bit via `oddMask ^= 1 << (code - 97)`.
2. Clear the lowest set bit with `oddMask & (oddMask - 1)`:
   - If the result is `0`, `oddMask` had either $0$ or $1$ bit set $\to$ return `"YES"`.
   - Otherwise, at least two characters have odd counts $\to$ return `"NO"`.

![Game of Thrones Diagram](../assets/game-of-thrones.svg)

---

## Flowchart

```mermaid
flowchart TD
    Start(["Start gameOfThrones(s)"]) --> Init["oddMask = 0"]
    Init --> Loop{"More characters in s?"}
    Loop -- Yes --> Toggle["oddMask ^= 1 << (charCode - 97)"]
    Toggle --> Loop
    Loop -- No --> Check{"(oddMask & (oddMask - 1)) === 0?"}
    Check -- Yes --> RetYes["Return 'YES'"]
    Check -- No --> RetNo["Return 'NO'"]
    RetYes --> End(["End"])
    RetNo --> End
```

---

## Complexity Analysis

- **Time Complexity**: $\mathcal{O}(n)$
  - Single pass through the string of length $n \le 10^5$, performing one bitwise shift and XOR per character.
- **Space Complexity**: $\mathcal{O}(1)$
  - Uses a single integer variable `oddMask` with zero arrays or hash maps.

---

## JavaScript Solution

- View the implementation: [gameOfThrones.js](../Javascript/gameOfThrones.js)
