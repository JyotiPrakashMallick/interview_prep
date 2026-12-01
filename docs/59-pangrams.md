# Pangrams

## Problem Overview

A **pangram** is a string that contains every letter of the English alphabet at least once. Given a sentence $s$, determine whether it is a pangram (ignoring letter case):
- Return `"pangram"` if every letter `'a'` through `'z'` appears in $s$.
- Otherwise, return `"not pangram"`.

### Constraints
- $0 < \text{length of } s \le 10^3$
- Each character $s[i] \in \{a\text{-}z, A\text{-}Z, \text{space}\}$.

### Examples
- $s = \text{"The quick brown fox jumps over the lazy dog"}$ $\to$ `"pangram"`
- $s = \text{"We promptly judged antique ivory buckles for the next prize"}$ $\to$ `"pangram"`
- $s = \text{"We promptly judged antique ivory buckles for the prize"}$ $\to$ `"not pangram"` (missing `'x'`)

---

## Visual Intuition: 26-Bit Alphabet Mask

Instead of calling `.toLowerCase()` (which allocates a new $\mathcal{O}(n)$ string) or maintaining a `Set` / array of size $26$, we can pack all $26$ letter flags into a single 32-bit integer `seenMask`:

1. Normalize case bit-wise: `code | 32` maps both `'A'..'Z'` ($65..90$) and `'a'..'z'` ($97..122$) into $97..122$.
2. Compute the alphabet offset `idx = (code | 32) - 97`. Spaces and non-letters fall outside $[0, 25]$ and are skipped.
3. Turn on the corresponding bit: `seenMask |= (1 << idx)`.
4. Compare `seenMask` against the target mask $2^{26} - 1$ (`0x3FFFFFF`). As soon as all $26$ bits are `1`, return `"pangram"` immediately without scanning the rest of the string.

![Pangrams Diagram](../assets/pangrams.svg)

---

## Flowchart

```mermaid
flowchart TD
    Start(["Start pangrams(s)"]) --> Init["FULL_MASK = (1 << 26) - 1, seenMask = 0"]
    Init --> Loop{"More characters in s?"}
    Loop -- Yes --> Offset["idx = (charCode | 32) - 97"]
    Offset --> Valid{"0 <= idx < 26?"}
    Valid -- Yes --> SetBit["seenMask |= (1 << idx)"]
    Valid -- No --> Loop
    SetBit --> CheckAll{"seenMask === FULL_MASK?"}
    CheckAll -- Yes --> ReturnYes["Return 'pangram'"]
    CheckAll -- No --> Loop
    Loop -- No --> ReturnNo["Return 'not pangram'"]
    ReturnYes --> End(["End"])
    ReturnNo --> End
```

---

## Complexity Analysis

- **Time Complexity**: $\mathcal{O}(n)$
  - Single pass over the string of length $n \le 10^3$, with early termination as soon as all $26$ distinct letters have been encountered.
- **Space Complexity**: $\mathcal{O}(1)$
  - Only a single 32-bit integer bitmask is used, with zero string or collection allocations.

---

## JavaScript Solution

- View the implementation: [pangrams.js](../Javascript/pangrams.js)
