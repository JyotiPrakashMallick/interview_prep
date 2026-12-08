# String Construction

## Problem Overview

Amanda wants to copy a lowercase English string $s$ into a new string $p$ (initially empty) using two operations any number of times:
1. Append a single character to the end of $p$ at a cost of **$1$ dollar**.
2. Choose **any substring** of $p$ and append it to the end of $p$ at a cost of **$0$ dollars**.

Find and return the **minimum cost** to construct $p = s$.

### Constraints
- $1 \le n \le 5$ (number of strings)
- $1 \le |s[i]| \le 10^5$
- Each string consists of lowercase English letters (`a-z`).

### Examples
- $s = \text{"abcd"}$ $\to$ 4 distinct letters $\to$ **$4$**.
- $s = \text{"abab"}$ $\to$ append `'a'` ($1$), append `'b'` ($1$), copy `"ab"` ($0$) $\to$ **$2$**.
- $s = \text{"abcabc"}$ $\to$ append `'a'`, `'b'`, `'c'` ($3$), copy `"abc"` ($0$) $\to$ **$3$**.

---

## Visual Intuition: Distinct Character Cost

Notice that the substring-copy operation applies to substrings of **any** length $\ge 1$:
- If the next character $c$ has **already appeared** earlier in $p$, then `"c"` itself is already a substring of $p$ and can be appended for **$0$ dollars**.
- If $c$ has **never appeared** in $p$, no existing substring of $p$ contains $c$, forcing Amanda to spend **$1$ dollar** to introduce it.

Therefore, copying longer blocks never saves more money than copying single repeated characters, and the optimal minimum cost is always equal to the **number of distinct characters in $s$**.

Using a 26-bit integer `mask`, we charge `$1` only the first time each letter bit is set, and exit early if `cost` reaches `26`.

![String Construction Diagram](../assets/string-construction.svg)

---

## Flowchart

```mermaid
flowchart TD
    Start(["Start stringConstruction(s)"]) --> Init["mask = 0, cost = 0"]
    Init --> Loop{"More chars in s?"}
    Loop -- Yes --> Bit["bit = 1 << (charCode - 97)"]
    Bit --> Seen{"(mask & bit) === 0?"}
    Seen -- Yes --> Charge["mask |= bit, cost++"]
    Charge --> All26{"cost === 26?"}
    All26 -- Yes --> RetCost["Return cost"]
    All26 -- No --> Loop
    Seen -- No --> Loop
    Loop -- No --> RetCost
    RetCost --> End(["End"])
```

---

## Complexity Analysis

- **Time Complexity**: $\mathcal{O}(n)$
  - Single pass over string $s$ of length $n \le 10^5$, terminating early if all $26$ alphabet letters are seen.
- **Space Complexity**: $\mathcal{O}(1)$
  - Uses only integer variables `mask` and `cost`, avoiding `Set` or array allocations.

---

## JavaScript Solution

- View the implementation: [stringConstruction.js](../Javascript/stringConstruction.js)
