# Sherlock and the Valid String

## Problem Overview

Sherlock considers a string $s$ **valid** if:
- All characters of $s$ appear the exact same number of times, **or**
- He can remove **just $1$ character at $1$ index** such that all remaining characters occur the exact same number of times.

Return `"YES"` if $s$ is valid, otherwise return `"NO"`.

### Constraints
- $1 \le |s| \le 10^5$
- Each character $s[i] \in \text{ascii}[a\text{-}z]$.

### Examples
- $s = \text{"abc"}$ $\to$ `{a:1, b:1, c:1}` $\to$ `"YES"`.
- $s = \text{"abcc"}$ $\to$ remove one `'c'` $\to$ `{a:1, b:1, c:1}` $\to$ `"YES"`.
- $s = \text{"abccc"}$ $\to$ removing `'c'` leaves `{a:1, b:1, c:2}` $\to$ `"NO"`.
- $s = \text{"aabbcd"}$ $\to$ two letters occur once (`'c'`, `'d'`) $\to$ `"NO"`.
- $s = \text{"aabbc"}$ $\to$ remove `'c'` $\to$ `{a:2, b:2}` $\to$ `"YES"`.

---

## Visual Intuition: Frequency-of-Frequencies

Count how often each letter `'a'`–`'z'` appears, then group all **non-zero** letter frequencies into a `freqCount` map (`frequency -> number of letters with this frequency`):

- **`freqCount.size === 1`**: All present letters already share the exact same frequency $\to$ `"YES"`.
- **`freqCount.size > 2`**: With $3$ or more distinct frequencies, deleting $1$ character can adjust at most $1$ letter's frequency, leaving at least $2$ distinct frequencies $\to$ `"NO"`.
- **`freqCount.size === 2`** (with sorted frequencies $f_1 < f_2$ and bucket counts $c_1, c_2$):
  1. **Single singleton outlier**: $f_1 = 1$ and $c_1 = 1$. Removing that single character eliminates its frequency bucket completely, leaving only $f_2$ $\to$ `"YES"`.
  2. **Single $+1$ peak**: $f_2 - f_1 = 1$ and $c_2 = 1$. Removing one copy of that single letter drops its frequency from $f_2$ down to $f_1$ $\to$ `"YES"`.
  3. **Anything else**: `"NO"`.

![Sherlock and the Valid String Diagram](../assets/sherlock-and-valid-string.svg)

---

## Flowchart

```mermaid
flowchart TD
    Start(["Start isValid(s)"]) --> Count["Count letter frequencies in Int32Array(26)"]
    Count --> Group["Build freqCount Map of non-zero frequencies"]
    Group --> Check1{"freqCount.size <= 1?"}
    Check1 -- Yes --> RetYes["Return 'YES'"]
    Check1 -- No --> Check2{"freqCount.size > 2?"}
    Check2 -- Yes --> RetNo["Return 'NO'"]
    Check2 -- No --> Sort["Sort 2 entries: (f1, c1), (f2, c2) with f1 < f2"]
    Sort --> Valid2{"(f1 === 1 && c1 === 1) OR (f2 - f1 === 1 && c2 === 1)?"}
    Valid2 -- Yes --> RetYes
    Valid2 -- No --> RetNo
    RetYes --> End(["End"])
    RetNo --> End
```

---

## Complexity Analysis

- **Time Complexity**: $\mathcal{O}(n)$
  - Single pass over $s$ of length $n \le 10^5$, followed by constant-size inspection of at most $26$ alphabet buckets.
- **Space Complexity**: $\mathcal{O}(1)$
  - Fixed `Int32Array(26)` and a `Map` bounded by $26$ entries.

---

## JavaScript Solution

- View the implementation: [sherlockAndValidString.js](../Javascript/sherlockAndValidString.js)
