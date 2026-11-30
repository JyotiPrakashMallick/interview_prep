# Two Characters

## Problem Overview

Given a string $s$, remove characters until the string consists of only **two alternating characters** (e.g., `"aba"`, `"abab"`, `"babab"`).
- When a character is removed, all occurrences of that character must be removed across the entire string.
- Determine the length of the longest possible string that contains just two alternating letters. If no such string can be formed, return $0$.

### Constraints
- $1 \le \text{length of } s \le 1000$
- $s[i] \in \text{ascii}['a'..'z']$

### Examples
- `s = "abaacdabd"`:
  - Removing `'a'` and `'c'` leaves `"bdbd"` of length $4$ (valid alternating string with `'b'` and `'d'`).
  - Answer is **4**.
- `s = "beabeefeab"`:
  - Removing `'e'` and `'f'` leaves `"babab"` of length $5$.
  - Answer is **5**.

---

## Visual Intuition: Exhaustive Pair Filtering

Since the alphabet consists only of lowercase English letters, there are at most $26$ distinct characters, which yields at most:
$$\binom{26}{2} = \frac{26 \times 25}{2} = 325 \text{ possible pairs}$$

For each pair $(c_1, c_2)$:
1. Traverse string $s$, considering only characters equal to $c_1$ or $c_2$.
2. Maintain the previous matched character. If any consecutive character equals the previous character, the pair is **invalid** (fails alternation).
3. If the entire string is processed without adjacent duplicates and has length $> 1$, track the maximum valid length found across all pairs.

![Two Characters Diagram](../assets/two-characters.svg)

---

## Flowchart

```mermaid
flowchart TD
    Start(["Start alternate(s)"]) --> GetUnique["uniqueChars = set(s)"]
    GetUnique --> PairLoop{"For each pair (c1, c2) in uniqueChars"}
    PairLoop -- Next Pair --> Scan["Scan s filtering for c1 or c2"]
    Scan --> AlternatingCheck{"Does filtered sequence alternate strictly?"}
    AlternatingCheck -- Yes --> UpdateMax["maxLength = max(maxLength, filteredLength)"]
    AlternatingCheck -- No --> PairLoop
    UpdateMax --> PairLoop
    PairLoop -- Done --> ReturnMax["Return maxLength"]
    ReturnMax --> End(["End"])
```

---

## Complexity Analysis

- **Time Complexity**: $\mathcal{O}(|\Sigma|^2 \cdot n)$
  - With $|\Sigma| \le 26$ and $n \le 1000$, total iterations $\approx 325 \times 1000 = 3.25 \times 10^5$, executing in a few milliseconds.
- **Space Complexity**: $\mathcal{O}(|\Sigma|)$
  - To store distinct characters and local counters.

---

## JavaScript Solution

- View the implementation: [twoCharacters.js](../Javascript/twoCharacters.js)
