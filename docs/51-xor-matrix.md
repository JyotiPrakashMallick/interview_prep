# XOR Matrix

## Problem Overview

A matrix has $m$ rows and $n$ columns. Given the first row, every later row is built from the one above it:

$$a_{i,j} = a_{i-1,j} \oplus a_{i-1,(j+1) \bmod n}$$

(the last column wraps around to column $0$). Print the last row.

Constraints:
- $1 \le n \le 10^5$
- $1 \le m \le 10^{18}$
- $0 \le a_{i,j} \le 10^9$

Example: $n = 4$, $m = 2$, first row $[6, 7, 1, 3]$ → $[6 \oplus 7,\ 7 \oplus 1,\ 1 \oplus 3,\ 3 \oplus 6] = [1, 6, 2, 5]$.

---

## Visual Intuition: Jump by Powers of Two

Building $m - 1 \approx 10^{18}$ rows one at a time is impossible. Instead, look at what **many** steps do at once.

1. After $t$ steps, each value is the XOR of $row[j + i]$ for every $i$ where $\binom{t}{i}$ is odd. XOR cancels pairs, so only the parity of each coefficient matters (like Pascal's triangle mod 2).
2. For $t = 2^p$, $\binom{2^p}{i}$ is odd **only** for $i = 0$ and $i = 2^p$ (Lucas' theorem). So the whole $2^p$ steps collapse to one jump:

$$\boxed{\text{after } 2^p \text{ steps: } row[j] \leftarrow row[j] \oplus row[(j + 2^p) \bmod n]}$$

3. Steps compose, so write $m - 1$ in binary and apply one $\mathcal{O}(n)$ jump for each set bit. For $m \le 10^{18}$ that is at most $60$ jumps.

Check with $2$ steps on $[6, 7, 1, 3]$:
- step by step: $[6,7,1,3] \to [1,6,2,5] \to [7,4,7,4]$
- one jump of $2$: $[6 \oplus 1,\ 7 \oplus 3,\ 1 \oplus 6,\ 3 \oplus 7] = [7, 4, 7, 4]$ ✔

![XOR Matrix Diagram](../assets/xor-matrix.svg)

---

## Precision Note

$m$ can reach $10^{18}$, beyond JavaScript's safe integer range ($2^{53}$). The step count $m - 1$ is kept as a `BigInt`, and $m$ should be passed as a string or `BigInt` so it is read exactly. The shift $2^p \bmod n$ stays below $n \le 10^5$, so it fits in a normal number.

---

## Flowchart

```mermaid
flowchart TD
    Start(["Start xorMatrix(m, firstRow)"]) --> Init["row = firstRow, steps = m - 1, shift = 1 mod n"]
    Init --> Loop{"steps > 0?"}
    Loop -- Yes --> Bit{"lowest bit of steps set?"}
    Bit -- Yes --> Jump["row[j] = row[j] XOR row[(j + shift) mod n] for all j"]
    Bit -- No --> Advance["shift = 2 * shift mod n, steps >>= 1"]
    Jump --> Advance
    Advance --> Loop
    Loop -- No --> Return["Return row"]
    Return --> End(["End"])
```

---

## Complexity Analysis

- **Time Complexity**: $\mathcal{O}(n \log m)$
  - At most $\lceil \log_2 m \rceil \le 60$ jumps, each $\mathcal{O}(n)$. With $n = 10^5$, $m = 10^{18}$ it runs in about $40\text{ ms}$.
- **Space Complexity**: $\mathcal{O}(n)$
  - The current row and the next row.

---

## JavaScript Solution

- View the implementation: [xorMatrix.js](../Javascript/xorMatrix.js)
