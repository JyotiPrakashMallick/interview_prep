# The Love-Letter Mystery

## Problem Overview

James wants to convert every word $s$ in a love letter into a **palindrome** while following two rules:
1. He can only **reduce** the value of a letter by $1$ per operation (e.g., `'d'` $\to$ `'c'`), and cannot increase letters or reduce more than $1$ step at once.
2. The letter `'a'` cannot be reduced further.

Find the **minimum number of operations** required to turn $s$ into a palindrome.

### Constraints
- $1 \le q \le 10$
- $1 \le |s| \le 10^4$
- All strings consist solely of lowercase English letters (`ascii[a-z]`).

### Examples
- $s = \text{"cde"}$ $\to$ `cde` $\to$ `cdd` $\to$ `cdc` $\to$ **2** operations.
- $s = \text{"abc"}$ $\to$ `abc` $\to$ `abb` $\to$ `aba` $\to$ **2** operations.
- $s = \text{"abcba"}$ $\to$ already a palindrome $\to$ **0** operations.
- $s = \text{"abcd"}$ $\to$ `'d'` $\to$ `'a'` ($3$) and `'c'` $\to$ `'b'` ($1$) $\to$ **4** operations.

---

## Visual Intuition: Mirrored Pair Reduction

In a palindrome, mirrored characters $(s[\text{left}], s[\text{right}])$ must match, and each mirrored pair is **completely independent** of every other pair.

Since characters can only move *down* alphabetically toward `'a'`, any valid common letter for $(s[\text{left}], s[\text{right}])$ is at most $\min(s[\text{left}], s[\text{right}])$. Leaving the smaller letter unchanged and reducing the larger letter down to it minimizes the number of steps:

$$\text{operations} = \sum_{i=0}^{\lfloor n/2 \rfloor - 1} \left| \text{ord}(s[i]) - \text{ord}(s[n - 1 - i]) \right|$$

If $n$ is odd, the middle character sits at the axis of symmetry and requires $0$ operations.

![The Love-Letter Mystery Diagram](../assets/the-love-letter-mystery.svg)

---

## Flowchart

```mermaid
flowchart TD
    Start(["Start theLoveLetterMystery(s)"]) --> Init["operations = 0, left = 0, right = s.length - 1"]
    Init --> Loop{"left < right?"}
    Loop -- Yes --> Add["operations += |s.charCodeAt(left) - s.charCodeAt(right)|"]
    Add --> Move["left++, right--"]
    Move --> Loop
    Loop -- No --> ReturnOps["Return operations"]
    ReturnOps --> End(["End"])
```

---

## Complexity Analysis

- **Time Complexity**: $\mathcal{O}(n)$
  - Two pointers traverse inward for $\lfloor n / 2 \rfloor$ steps ($n \le 10^4$).
- **Space Complexity**: $\mathcal{O}(1)$
  - Only scalar integer variables are used, with zero string mutations.

---

## JavaScript Solution

- View the implementation: [theLoveLetterMystery.js](../Javascript/theLoveLetterMystery.js)
