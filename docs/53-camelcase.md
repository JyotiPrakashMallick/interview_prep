# CamelCase

## Problem Overview

A string $s$ contains one or more words concatenated in CamelCase:
- All letters in the first word are lowercase.
- For each subsequent word, the first letter is uppercase and the rest are lowercase.

Given $s$, return the total number of words in $s$.

### Constraints
- $1 \le \text{length of } s \le 10^5$
- $s$ is guaranteed to be a valid CamelCase string.

### Examples
- $s = \text{"oneTwoThree"} \to 3$ words (`'one'`, `'Two'`, `'Three'`).
- $s = \text{"saveChangesInTheEditor"} \to 5$ words (`'save'`, `'Changes'`, `'In'`, `'The'`, `'Editor'`).

---

## Visual Intuition: Uppercase Word Boundaries

Since the string always starts with a lowercase word, the total count of words in any valid CamelCase string is:

$$\text{Word Count} = 1 + \sum_{i=0}^{n-1} [s[i] \in \text{['A'..'Z']}]$$

Every uppercase letter signals the arrival of a new word!

![CamelCase Diagram](../assets/camelcase.svg)

---

## Flowchart

```mermaid
flowchart TD
    Start(["Start camelcase(s)"]) --> CheckEmpty{"s is empty?"}
    CheckEmpty -- Yes --> ReturnZero["Return 0"]
    CheckEmpty -- No --> Init["wordCount = 1, i = 0"]
    Init --> Loop{"i < s.length?"}
    Loop -- Yes --> CheckUpper{"s[i] >= 'A' && s[i] <= 'Z'?"}
    CheckUpper -- Yes --> Inc["wordCount++"]
    CheckUpper -- No --> Next["i++"]
    Inc --> Next
    Next --> Loop
    Loop -- No --> ReturnCount["Return wordCount"]
    ReturnCount --> End(["End"])
    ReturnZero --> End
```

---

## Complexity Analysis

- **Time Complexity**: $\mathcal{O}(n)$
  - Single pass through the string of length $n \le 10^5$.
- **Space Complexity**: $\mathcal{O}(1)$
  - Only a single counter variable is used.

---

## JavaScript Solution

- View the implementation: [camelcase.js](../Javascript/camelcase.js)
