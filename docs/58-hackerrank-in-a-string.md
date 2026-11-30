# HackerRank in a String!

## Problem Overview

A string $s$ contains the word `"hackerrank"` if a **subsequence** of its characters spells `"hackerrank"`. 
A subsequence preserves the original left-to-right relative order of characters selected from $s$.

More formally, there must exist indices $p[0] < p[1] < \dots < p[9]$ such that:
$$s[p[0]] = \text{'h'},\ s[p[1]] = \text{'a'},\ s[p[2]] = \text{'c'},\ \dots,\ s[p[9]] = \text{'k'}$$

Return `"YES"` if such a subsequence exists, otherwise `"NO"`.

### Constraints
- $2 \le q \le 10^2$ (number of queries)
- $10 \le \text{length of } s \le 10^4$
- $s$ consists of lowercase English letters (`ascii[a-z]`).

### Examples
- $s = \text{"haacckkerrannkk"} \to$ `"YES"` (has all letters `h-a-c-k-e-r-r-a-n-k` in order).
- $s = \text{"haacckkerannk"} \to$ `"NO"` (missing the second `'r'`).
- $s = \text{"hccaakkerrannkk"} \to$ `"NO"` (no `'c'` appears after the first `'a'`).

---

## Visual Intuition: Two-Pointer Greedy Subsequence Matching

A greedy approach is provably optimal for subsequence verification:
- Whenever the current character of $s$ matches the current required letter of `"hackerrank"`, we match it immediately.
- Matching the earliest possible occurrence in $s$ leaves the maximum remaining suffix of $s$ available to match subsequent target characters.
- If we advance through all $10$ target characters before exhausting $s$, we immediately return `"YES"`. If the string ends before matching all $10$ characters, return `"NO"`.

![HackerRank in a String Diagram](../assets/hackerrank-in-a-string.svg)

---

## Flowchart

```mermaid
flowchart TD
    Start(["Start hackerrankInString(s)"]) --> Init["target = 'hackerrank', targetIdx = 0"]
    Init --> Loop{"i < s.length?"}
    Loop -- Yes --> CheckChar{"s[i] === target[targetIdx]?"}
    CheckChar -- Yes --> Inc["targetIdx++"]
    Inc --> CheckDone{"targetIdx === 10?"}
    CheckDone -- Yes --> ReturnYes["Return 'YES'"]
    CheckDone -- No --> Next["i++"]
    CheckChar -- No --> Next
    Next --> Loop
    Loop -- No --> ReturnNo["Return 'NO'"]
    ReturnYes --> End(["End"])
    ReturnNo --> End
```

---

## Complexity Analysis

- **Time Complexity**: $\mathcal{O}(n)$
  - Single pass through the string $s$ of length $n \le 10^4$. Early termination occurs as soon as all $10$ letters match.
- **Space Complexity**: $\mathcal{O}(1)$
  - Only a pointer index and constant reference string are needed.

---

## JavaScript Solution

- View the implementation: [hackerrankInString.js](../Javascript/hackerrankInString.js)
