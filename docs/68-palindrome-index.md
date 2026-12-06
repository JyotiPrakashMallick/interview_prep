# Palindrome Index

## Problem Overview

Given a string $s$ of lowercase English letters (`ascii[a-z]`), find the index of a single character that can be deleted to make $s$ a **palindrome**.
- If multiple valid indices exist, return any one of them.
- If $s$ is **already a palindrome** or **no single deletion** can form a palindrome, return `-1`.

### Constraints
- $1 \le q \le 20$
- $1 \le |s| \le 10^5 + 5$
- $s[i] \in \text{ascii}[a\text{-}z]$

### Examples
- $s = \text{"bcbc"}$ $\to$ remove `'b'` at index `0` (leaving `"cbc"`) or `'c'` at index `3` (leaving `"bcb"`).
- $s = \text{"aaab"}$ $\to$ remove `'b'` at index `3` (leaving `"aaa"`).
- $s = \text{"baa"}$ $\to$ remove `'b'` at index `0` (leaving `"aa"`).
- $s = \text{"aaa"}$ $\to$ already a palindrome $\to$ `-1`.

---

## Visual Intuition: Two-Pointer First-Mismatch Branching

Instead of testing all $n$ possible removals in $\mathcal{O}(n^2)$ time, walk two pointers `left = 0` and `right = n - 1` inward:

1. While `s[left] === s[right]`, advance both pointers inward. If they cross without mismatch, $s$ is already a palindrome $\to$ return `-1`.
2. At the **first mismatch** (`s[left] !== s[right]`):
   - Every outer character pair is already symmetric, so any valid single deletion **must** remove either `s[left]` or `s[right]`.
   - Test if the inner range `s[left + 1 .. right]` is a palindrome. If yes, return `left`.
   - Otherwise, test if `s[left .. right - 1]` is a palindrome. If yes, return `right`.
   - If neither is a palindrome, return `-1`.

Checking indices directly in place avoids allocating sliced substrings, keeping auxiliary space strictly $\mathcal{O}(1)$.

![Palindrome Index Diagram](../assets/palindrome-index.svg)

---

## Flowchart

```mermaid
flowchart TD
    Start(["Start palindromeIndex(s)"]) --> Init["left = 0, right = s.length - 1"]
    Init --> Loop{"left < right?"}
    Loop -- No --> RetAlready["Return -1 (already palindrome)"]
    Loop -- Yes --> Eq{"s[left] === s[right]?"}
    Eq -- Yes --> Step["left++, right--"]
    Step --> Loop
    Eq -- No --> TryLeft{"isPalindromeRange(s, left + 1, right)?"}
    TryLeft -- Yes --> RetLeft["Return left"]
    TryLeft -- No --> TryRight{"isPalindromeRange(s, left, right - 1)?"}
    TryRight -- Yes --> RetRight["Return right"]
    TryRight -- No --> RetFail["Return -1"]
    RetAlready --> End(["End"])
    RetLeft --> End
    RetRight --> End
    RetFail --> End
```

---

## Complexity Analysis

- **Time Complexity**: $\mathcal{O}(n)$
  - The outer loop scans each character at most once, and upon the first mismatch at most two linear range scans are executed ($n \le 10^5 + 5$).
- **Space Complexity**: $\mathcal{O}(1)$
  - Only index pointers are stored, with no string slices or extra arrays.

---

## JavaScript Solution

- View the implementation: [palindromeIndex.js](../Javascript/palindromeIndex.js)
