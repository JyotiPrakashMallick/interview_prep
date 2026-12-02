# Funny String

## Problem Overview

To determine whether a string $s$ is **Funny**, compare the list of absolute differences in ASCII values between adjacent characters in $s$ with the same list for its reverse $s_{\text{reverse}}$:
- If both lists are identical, return `"Funny"`.
- Otherwise, return `"Not Funny"`.

### Constraints
- $1 \le q \le 10$ (number of queries)
- $2 \le \text{length of } s \le 10000$

### Examples
- $s = \text{"lmnop"}$ (ordinals $[108, 109, 110, 111, 112]$):
  - Adjacent differences: $[1, 1, 1, 1]$; reverse `"ponml"` also gives $[1, 1, 1, 1]$ $\to$ `"Funny"`.
- $s = \text{"acxz"}$:
  - Adjacent differences: $[|99-97|, |120-99|, |122-120|] = [2, 21, 2]$ $\to$ `"Funny"`.
- $s = \text{"bcxz"}$:
  - Adjacent differences: $[1, 21, 2]$ vs reverse $[2, 21, 1]$ $\to$ `"Not Funny"`.

---

## Visual Intuition: Palindromic Differences Without Reversal

Reversing a string $s$ of length $n$ simply reverses its sequence of adjacent ASCII differences. Thus, $s$ is funny if and only if its adjacent difference array is a **palindrome**:

$$|s[i] - s[i - 1]| = |s[n - i] - s[n - 1 - i]| \quad \forall\, 1 \le i \le \lfloor n / 2 \rfloor$$

By directly reading ASCII codes via `charCodeAt` from both ends toward the middle, we eliminate creating a reversed string or difference arrays, achieving $\mathcal{O}(1)$ auxiliary space with early exit on the first mismatch.

![Funny String Diagram](../assets/funny-string.svg)

---

## Flowchart

```mermaid
flowchart TD
    Start(["Start funnyString(s)"]) --> Init["n = s.length, i = 1"]
    Init --> Loop{"i <= floor(n / 2)?"}
    Loop -- Yes --> Calc["leftDiff = |s[i] - s[i-1]|, rightDiff = |s[n-i] - s[n-1-i]|"]
    Calc --> Match{"leftDiff === rightDiff?"}
    Match -- No --> ReturnNot["Return 'Not Funny'"]
    Match -- Yes --> Inc["i++"]
    Inc --> Loop
    Loop -- No --> ReturnFunny["Return 'Funny'"]
    ReturnNot --> End(["End"])
    ReturnFunny --> End
```

---

## Complexity Analysis

- **Time Complexity**: $\mathcal{O}(n)$
  - At most $\lfloor n / 2 \rfloor$ iterations, each performing $\mathcal{O}(1)$ ASCII subtractions.
- **Space Complexity**: $\mathcal{O}(1)$
  - No reversed string or intermediate arrays are allocated.

---

## JavaScript Solution

- View the implementation: [funnyString.js](../Javascript/funnyString.js)
