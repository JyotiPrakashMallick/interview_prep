# Alternating Characters

## Problem Overview

You are given a string $s$ containing only the characters `'A'` and `'B'`. You may delete zero or more characters from $s$ so that **no two adjacent characters match**. Return the **minimum number of deletions** required.

### Constraints
- $1 \le q \le 10$
- $1 \le \text{length of } s \le 10^5$
- Each character $s[i] \in \{\text{'A'}, \text{'B'}\}$.

### Examples
- $s = \text{"AABAAB"}$ $\to$ remove `'A'` at indices $0$ and $3$ to get `"ABAB"` $\to$ **2** deletions.
- $s = \text{"AAAA"}$ $\to$ **3** deletions.
- $s = \text{"ABABABAB"}$ $\to$ **0** deletions.
- $s = \text{"AAABBB"}$ $\to$ **4** deletions (to form `"AB"`).

---

## Visual Intuition: Greedy Run Collapsing

Every string over $\{\text{'A'}, \text{'B'}\}$ is a sequence of maximal alternating runs (e.g., `"AAABBB"` has run `"AAA"` followed by run `"BBB"`).

- From any run of length $k$ identical characters, at most $1$ character can survive without adjacent duplicates, forcing at least $k - 1$ deletions.
- Keeping $1$ character per run already alternates (`'A'`, `'B'`, `'A'`, ...), so we never need to delete an entire run.
- Consequently, the exact minimum number of deletions is simply the number of positions $i \ge 1$ where a character matches its left neighbor:

$$\text{deletions} = \sum_{i=1}^{n-1} [s[i] = s[i - 1]]$$

![Alternating Characters Diagram](../assets/alternating-characters.svg)

---

## Flowchart

```mermaid
flowchart TD
    Start(["Start alternatingCharacters(s)"]) --> Init["deletions = 0, i = 1"]
    Init --> Loop{"i < s.length?"}
    Loop -- Yes --> Match{"s[i] === s[i - 1]?"}
    Match -- Yes --> IncDel["deletions++"]
    Match -- No --> Next["i++"]
    IncDel --> Next
    Next --> Loop
    Loop -- No --> ReturnDel["Return deletions"]
    ReturnDel --> End(["End"])
```

---

## Complexity Analysis

- **Time Complexity**: $\mathcal{O}(n)$
  - Single pass through the string of length $n \le 10^5$.
- **Space Complexity**: $\mathcal{O}(1)$
  - Constant auxiliary space with zero string or array allocations.

---

## JavaScript Solution

- View the implementation: [alternatingCharacters.js](../Javascript/alternatingCharacters.js)
