# Mars Exploration

## Problem Overview

A space explorer's craft crashed on Mars, sending a continuous sequence of repeated `"SOS"` distress messages back to Earth. Along the way through space, cosmic radiation altered some of the letters.

Given the received signal string $s$ (guaranteed to have a length that is a multiple of $3$), determine how many characters have been altered from the original `"SOSSOSSOS..."` sequence.

### Constraints
- $1 \le \text{length of } s \le 99$
- $\text{length of } s \pmod 3 = 0$
- $s$ consists only of uppercase English letters (`ascii[A-Z]`).

### Examples
- $s = \text{"SOSTOT"}$:
  - Expected: `"SOSSOS"`
  - Differences: Index 3 (`'T'` vs `'S'`) and Index 5 (`'T'` vs `'S'`) $\to$ **2** altered letters.
- $s = \text{"SOSSPSSQSSOR"}$:
  - Expected: `"SOSSOSSOSSOS"`
  - Differences: Index 4 (`'P'`), Index 7 (`'Q'`), Index 11 (`'R'`) $\to$ **3** altered letters.

---

## Visual Intuition: Modulo 3 Periodic Comparison

The expected signal is periodic with period $3$, where the pattern is:
$$\text{expected}[i] = \begin{cases} \text{'S'} & \text{if } i \bmod 3 = 0 \\ \text{'O'} & \text{if } i \bmod 3 = 1 \\ \text{'S'} & \text{if } i \bmod 3 = 2 \end{cases}$$

Equivalently, $\text{expected}[i] = \text{"SOS"}[i \bmod 3]$. We iterate from $i = 0$ to $n - 1$ and count every mismatch where $s[i] \ne \text{"SOS"}[i \bmod 3]$.

![Mars Exploration Diagram](../assets/mars-exploration.svg)

---

## Flowchart

```mermaid
flowchart TD
    Start(["Start marsExploration(s)"]) --> Init["alteredCount = 0, pattern = 'SOS'"]
    Init --> Loop{"i < s.length?"}
    Loop -- Yes --> Check{"s[i] !== pattern[i % 3]?"}
    Check -- Yes --> Inc["alteredCount++"]
    Check -- No --> Next["i++"]
    Inc --> Next
    Next --> Loop
    Loop -- No --> ReturnAns["Return alteredCount"]
    ReturnAns --> End(["End"])
```

---

## Complexity Analysis

- **Time Complexity**: $\mathcal{O}(n)$
  - Single pass through the received signal string of length $n \le 99$.
- **Space Complexity**: $\mathcal{O}(1)$
  - Only a counter variable and reference string are used.

---

## JavaScript Solution

- View the implementation: [marsExploration.js](../Javascript/marsExploration.js)
