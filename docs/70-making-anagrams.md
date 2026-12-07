# Making Anagrams

## Problem Overview

Two strings are **anagrams** if they contain the exact same characters with the exact same frequencies. Given two strings $s_1$ and $s_2$ (not necessarily of equal length), determine the **minimum number of character deletions** (from either $s_1$ or $s_2$) required to make $s_1$ and $s_2$ anagrams of one another.

### Constraints
- $1 \le |s_1|, |s_2| \le 10^4$
- Both $s_1$ and $s_2$ consist only of lowercase English letters (`ascii[a-z]`).

### Examples
- $s_1 = \text{"abc"}$, $s_2 = \text{"amnop"}$ $\to$ keep `'a'`, delete `"bc"` and `"mnop"` $\to$ **6** deletions.
- $s_1 = \text{"cde"}$, $s_2 = \text{"abc"}$ $\to$ keep `'c'`, delete `"de"` and `"ab"` $\to$ **4** deletions.
- $s_1 = \text{"bacdc"}$, $s_2 = \text{"dcbac"}$ $\to$ already anagrams $\to$ **0** deletions.

---

## Visual Intuition: Symmetric Frequency Difference

To preserve the maximum possible number of shared letters, keep the **multiset intersection** of $s_1$ and $s_2$ ($\min(\text{count}_1(c), \text{count}_2(c))$ occurrences of each letter $c$) and delete all remaining excess characters.

Using a single $26$-element signed difference array `diff`:
1. Add $+1$ for every character in $s_1$.
2. Add $-1$ for every character in $s_2$.
3. Every letter $c$ then holds $\text{diff}[c] = \text{count}_1(c) - \text{count}_2(c)$, so the minimum deletions required is:

$$\text{deletions} = \sum_{c=\text{'a'}}^{\text{'z'}} |\text{diff}[c]|$$

![Making Anagrams Diagram](../assets/making-anagrams.svg)

---

## Flowchart

```mermaid
flowchart TD
    Start(["Start makingAnagrams(s1, s2)"]) --> Init["diff = new Int32Array(26)"]
    Init --> Scan1["For each char c in s1: diff[c - 'a']++"]
    Scan1 --> Scan2["For each char c in s2: diff[c - 'a']--"]
    Scan2 --> Sum["deletions = sum(|diff[k]|) for k = 0..25"]
    Sum --> ReturnDel["Return deletions"]
    ReturnDel --> End(["End"])
```

---

## Complexity Analysis

- **Time Complexity**: $\mathcal{O}(|s_1| + |s_2|)$
  - One linear scan over $s_1$, one linear scan over $s_2$, and a constant $26$-step summation.
- **Space Complexity**: $\mathcal{O}(1)$
  - Uses a fixed `Int32Array(26)` regardless of string length.

---

## JavaScript Solution

- View the implementation: [makingAnagrams.js](../Javascript/makingAnagrams.js)
