# Beautiful Binary String

## Problem Overview

Alice has a binary string $b$. She considers $b$ **beautiful** if and only if it does **not** contain the substring `"010"`.

In a single step, Alice can flip any `'0'` to `'1'` or `'1'` to `'0'`. Count and return the **minimum number of steps** needed to make $b$ beautiful.

### Constraints
- $1 \le n \le 100$
- $b[i] \in \{0, 1\}$

### Examples
- $b = \text{"010"}$ $\to$ flip any bit $\to$ **1** move.
- $b = \text{"0101010"}$ $\to$ flip index $2$ and index $6$ (`"0111011"`) $\to$ **2** moves.
- $b = \text{"01100"}$ $\to$ already has no `"010"` $\to$ **0** moves.
- $b = \text{"0100101010"}$ $\to$ **3** moves.

---

## Visual Intuition: Greedy Right-End Flip

Whenever we encounter the leftmost remaining `"010"` at index $i$:
- Flipping `b[i + 2]` from `'0'` to `'1'` fixes `"010"` at index $i$ **and** simultaneously breaks any overlapping `"010"` that starts at index $i + 2$ (such as in `"01010"` $\to$ `"01110"`).
- After flipping `b[i + 2]` to `'1'`, neither index $i + 1$ (`'1'`) nor index $i + 2$ (`'1'`) can start a `"010"` substring. Thus we can jump directly to `i += 3` without even mutating the string!

Equivalently, the minimum number of flips is simply the maximum number of **non-overlapping** `"010"` substrings in $b$.

![Beautiful Binary String Diagram](../assets/beautiful-binary-string.svg)

---

## Flowchart

```mermaid
flowchart TD
    Start(["Start beautifulBinaryString(b)"]) --> Init["moves = 0, i = 0"]
    Init --> Loop{"i <= b.length - 3?"}
    Loop -- Yes --> Match{"b[i..i+2] === '010'?"}
    Match -- Yes --> FlipSkip["moves++, i += 3"]
    Match -- No --> Step["i++"]
    FlipSkip --> Loop
    Step --> Loop
    Loop -- No --> ReturnMoves["Return moves"]
    ReturnMoves --> End(["End"])
```

---

## Complexity Analysis

- **Time Complexity**: $\mathcal{O}(n)$
  - Single pass through the binary string of length $n \le 100$.
- **Space Complexity**: $\mathcal{O}(1)$
  - Only scalar variables `moves` and `i` are used; no string copy or array is created.

---

## JavaScript Solution

- View the implementation: [beautifulBinaryString.js](../Javascript/beautifulBinaryString.js)
