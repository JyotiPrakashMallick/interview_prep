# Separate the Numbers

## Problem Overview

A numeric string $s$ is **beautiful** if it can be partitioned into two or more positive integers $a[1], a[2], \dots, a[n]$ ($n \ge 2$) such that:
1. $a[i] - a[i - 1] = 1$ for all $1 < i \le n$ (each number is strictly $1$ greater than the previous).
2. No $a[i]$ has a leading zero (e.g., `"02"` is invalid).
3. Elements remain in their original order.

For a query string $s$, print `"YES x"` if it is beautiful (where $x$ is the smallest valid starting integer), or `"NO"` otherwise.

### Constraints
- $1 \le q \le 10$
- $1 \le |s| \le 32$
- $s[i] \in \{0\text{-}9\}$

### Examples
- $s = \text{"1234"}$ $\to$ `"1" + "2" + "3" + "4"` $\to$ `YES 1`
- $s = \text{"91011"}$ $\to$ `"9" + "10" + "11"` $\to$ `YES 9`
- $s = \text{"99100"}$ $\to$ `"99" + "100"` $\to$ `YES 99`
- $s = \text{"10203"}$ $\to$ `"1" + "02" + "03"` (leading zeros) $\to$ `NO`

---

## Visual Intuition: Prefix Length Enumeration

Once the first integer $x$ is fixed, the rest of the sequence ($x+1, x+2, \dots$) is **completely deterministic**—there is zero branching or backtracking.

1. If $|s| < 2$ or $s[0] = \text{'0'}$, immediately print `"NO"`.
2. Since the sequence must contain at least $2$ integers, the first integer $x$ can occupy at most $\lfloor |s| / 2 \rfloor$ digits.
3. Try each initial length $\text{len} \in [1, \lfloor |s|/2 \rfloor]$ in ascending order:
   - Parse `first = BigInt(s.slice(0, len))`. Using `BigInt` avoids JavaScript's 53-bit `Number.MAX_SAFE_INTEGER` overflow when $|s| \le 32$ (prefixes up to $16$ digits).
   - Repeatedly verify that `s` continues with `(first + 1n).toString()`, `(first + 2n).toString()`, etc., until reaching the end of `s`.
   - Trying shorter lengths first ensures the first valid match is the smallest possible $x$.

![Separate the Numbers Diagram](../assets/separate-the-numbers.svg)

---

## Flowchart

```mermaid
flowchart TD
    Start(["Start separateNumbers(s)"]) --> Guard{"s.length < 2 OR s[0] == '0'?"}
    Guard -- Yes --> PrintNo["Print 'NO'"]
    Guard -- No --> LoopLen["For len = 1 to floor(s.length / 2)"]
    LoopLen --> Init["first = BigInt(s[0..len]), next = first + 1n, pos = len"]
    Init --> MatchLoop{"pos < s.length?"}
    MatchLoop -- Yes --> Starts{"s.startsWith(next.toString(), pos)?"}
    Starts -- Yes --> Advance["pos += nextStr.length, next += 1n"]
    Advance --> MatchLoop
    Starts -- No --> NextLen["Try next len"]
    NextLen --> LoopLen
    MatchLoop -- No --> PrintYes["Print 'YES ' + first"]
    LoopLen -- Exhausted --> PrintNo
    PrintYes --> End(["End"])
    PrintNo --> End
```

---

## Complexity Analysis

- **Time Complexity**: $\mathcal{O}(n^2)$
  - Up to $\lfloor n / 2 \rfloor$ prefix lengths are tested, each scanning at most $n$ characters. Since $n \le 32$, this performs at most a few hundred operations.
- **Space Complexity**: $\mathcal{O}(n)$
  - Temporary string representations for `first` and `next` take at most $n$ characters.

---

## JavaScript Solution

- View the implementation: [separateNumbers.js](../Javascript/separateNumbers.js)
