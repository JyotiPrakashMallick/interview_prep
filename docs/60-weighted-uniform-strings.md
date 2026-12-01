# Weighted Uniform Strings

## Problem Overview

Each lowercase English letter `'a'` through `'z'` is assigned a weight from $1$ to $26$:
$$\text{weight}(c) = \text{ord}(c) - \text{ord}(\text{'a'}) + 1$$

A **uniform string** consists of a single character repeated one or more times (e.g., `"a"`, `"ccc"`, `"dddd"`).
Given a string $s$ and an array `queries` of integer weights, let $U$ be the set of weights of all uniform contiguous substrings of $s$. Return an array where each element is `"Yes"` if $\text{queries}[i] \in U$, and `"No"` otherwise.

### Constraints
- $1 \le |s| \le 10^5$
- $1 \le |\text{queries}| \le 10^5$
- $1 \le \text{queries}[i] \le 10^7$
- $s$ contains only lowercase English letters (`a-z`).

### Example
- $s = \text{"abbcccdddd"}$, `queries = [1, 7, 5, 4, 15]`
- Uniform substring weights $U$:
  - `"a"` $\to 1$
  - `"b"`, `"bb"` $\to 2, 4$
  - `"c"`, `"cc"`, `"ccc"` $\to 3, 6, 9$
  - `"d"`, `"dd"`, `"ddd"`, `"dddd"` $\to 4, 8, 12, 16$
- Result: `["Yes", "No", "No", "Yes", "No"]`

---

## Visual Intuition: Contiguous Run Accumulation

Enumerating all substrings takes $\mathcal{O}(|s|^2)$, which is too slow for $|s| \le 10^5$. Because only **uniform** contiguous substrings matter, each character in $s$ extends the current run if it matches the previous character, or starts a fresh run of length $1$ otherwise:

1. Compute the character weight `baseWeight = s.charCodeAt(i) - 96`.
2. If `s[i] === prevChar`, add `baseWeight` to `currentWeight`; else reset `currentWeight = baseWeight`.
3. Insert `currentWeight` into a `Set` $U$.
4. Every query is then answered in $\mathcal{O}(1)$ average time via `U.has(q)`.

![Weighted Uniform Strings Diagram](../assets/weighted-uniform-strings.svg)

---

## Flowchart

```mermaid
flowchart TD
    Start(["Start weightedUniformStrings(s, queries)"]) --> Init["weights = new Set(), prevChar = '', currentWeight = 0"]
    Init --> Loop{"More chars in s?"}
    Loop -- Yes --> Base["base = charCode - 96"]
    Base --> Same{"char === prevChar?"}
    Same -- Yes --> AddW["currentWeight += base"]
    Same -- No --> ResetW["prevChar = char, currentWeight = base"]
    AddW --> Insert["weights.add(currentWeight)"]
    ResetW --> Insert
    Insert --> Loop
    Loop -- No --> Answer["Map each q in queries to weights.has(q) ? 'Yes' : 'No'"]
    Answer --> End(["End"])
```

---

## Complexity Analysis

- **Time Complexity**: $\mathcal{O}(|s| + |\text{queries}|)$
  - One linear pass over $s$ to populate the `Set` of uniform weights (at most $|s|$ entries), followed by one linear pass over `queries` with $\mathcal{O}(1)$ set lookups.
- **Space Complexity**: $\mathcal{O}(|s| + |\text{queries}|)$
  - Up to $|s|$ distinct weights stored in `weights`, plus the returned array of size $|\text{queries}|$.

---

## JavaScript Solution

- View the implementation: [weightedUniformStrings.js](../Javascript/weightedUniformStrings.js)
