# Two Strings

## Problem Overview

Given two strings $s_1$ and $s_2$, determine whether they share a **common substring**. A substring may be as short as a single character.
- Return `"YES"` if a common substring exists.
- Otherwise, return `"NO"`.

### Constraints
- $1 \le p \le 10$ (number of test cases)
- $1 \le |s_1|, |s_2| \le 10^5$
- Both $s_1$ and $s_2$ consist of characters in `ascii[a-z]`.

### Examples
- $s_1 = \text{"and"}$, $s_2 = \text{"art"}$ $\to$ share `"a"` $\to$ `"YES"`.
- $s_1 = \text{"be"}$, $s_2 = \text{"cat"}$ $\to$ no common characters $\to$ `"NO"`.
- $s_1 = \text{"hello"}$, $s_2 = \text{"world"}$ $\to$ share `"o"` and `"l"` $\to$ `"YES"`.

---

## Visual Intuition: 1-Character Substring Bitmask

Searching for multi-character substrings is unnecessary:
- Any common substring of length $k \ge 1$ contains at least $1$ character shared by both strings.
- Conversely, any single shared character is already a valid common substring of length $1$.

Thus, the problem reduces strictly to **character-set overlap** between $s_1$ and $s_2$:

1. Encode every letter appearing in $s_1$ as a bit inside a 32-bit integer `mask` (`mask |= 1 << (code - 97)`), breaking early if all $26$ letters are already set.
2. Scan $s_2$ and immediately return `"YES"` as soon as `(mask & (1 << (code - 97))) !== 0`.
3. If no character matches, return `"NO"`.

![Two Strings Diagram](../assets/two-strings.svg)

---

## Flowchart

```mermaid
flowchart TD
    Start(["Start twoStrings(s1, s2)"]) --> Build["mask = 0; set bit (c - 'a') for each c in s1"]
    Build --> Scan{"More chars in s2?"}
    Scan -- Yes --> Hit{"(mask & (1 << (c - 'a'))) !== 0?"}
    Hit -- Yes --> RetYes["Return 'YES'"]
    Hit -- No --> Scan
    Scan -- No --> RetNo["Return 'NO'"]
    RetYes --> End(["End"])
    RetNo --> End
```

---

## Complexity Analysis

- **Time Complexity**: $\mathcal{O}(|s_1| + |s_2|)$
  - Single pass over $s_1$ (stopping early if all $26$ letters appear) and single pass over $s_2$ (stopping early on the first match).
- **Space Complexity**: $\mathcal{O}(1)$
  - Uses only a single integer bitmask `mask`, with zero `Set` or array allocations.

---

## JavaScript Solution

- View the implementation: [twoStrings.js](../Javascript/twoStrings.js)
