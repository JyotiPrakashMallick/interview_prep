# Maximum Palindromes

## Problem Overview

Given a lowercase English string $s$ and $q$ queries $(l, r)$ using **1-based inclusive** indices, consider all palindromes that can be constructed by selecting a subset of characters from substring $s_{l \dots r}$ and rearranging them.

Return the **number of distinct maximum-length palindromes**, modulo $10^9 + 7$.

### Constraints
- $1 \le |s| \le 10^5$
- $1 \le q \le 10^5$
- $1 \le l_i \le r_i \le |s|$
- $s$ consists solely of lowercase English letters (`a-z`).

### Examples
- $s = \text{"madamimadam"}$, $l = 4, r = 7 \implies s_{4\dots 7} = \text{"amim"}$ $\to$ max-length palindromes are `"mam"` and `"mim"` $\to$ **2**.
- $s = \text{"week"}$, $l = 1, r = 4$ $\to$ `"ewe"` and `"eke"` $\to$ **2**.
- $s = \text{"abab"}$, $l = 1, r = 4$ $\to$ `"abba"` and `"baab"` $\to$ **2**.

---

## Visual Intuition: Prefix Frequencies & Multinomial Counting

Let $c_0, c_1, \dots, c_{25}$ be the frequencies of `'a'`–`'z'` in $s_{l \dots r}$:

1. Every pair of identical letters contributes $p_k = \lfloor c_k / 2 \rfloor$ characters to the **left half** (and symmetrically to the right half), giving total half-length $P = \sum_{k=0}^{25} p_k$.
2. Let $O = \sum_{k=0}^{25} (c_k \bmod 2)$ be the count of letters with an **odd** frequency:
   - If $O > 0$, choosing any $1$ of those $O$ leftover letters for the center extends the maximum length to $2P + 1$ ($O$ center choices).
   - If $O = 0$, the center is empty ($1$ choice), giving length $2P$.
3. Because each unique left half + center choice uniquely determines a palindrome, the total count is the **multinomial coefficient**:

$$\text{Answer} = \left( \frac{P!}{\prod_{k=0}^{25} p_k!} \times \max(1, O) \right) \bmod (10^9 + 7)$$

Precomputing a $26 \times (n + 1)$ prefix frequency table and modular factorials / inverse factorials in `initialize(s)` reduces each `answerQuery(l, r)` to just $26$ arithmetic steps.

![Maximum Palindromes Diagram](../assets/maximum-palindromes.svg)

---

## Flowchart

```mermaid
flowchart TD
    Start(["initialize(s)"]) --> Pref["Build 26 x (n+1) prefixFreq table"]
    Pref --> Fact["Precompute fact[0..n/2] & invFact[0..n/2] mod (10^9+7)"]
    Fact --> Query(["answerQuery(l, r)"])
    Query --> Loop["For k = 0..25: c = prefixFreq[k][r] - prefixFreq[k][l-1]"]
    Loop --> Accum["totalPairs += floor(c/2), denomInv *= invFact[floor(c/2)], oddCount += (c & 1)"]
    Accum --> Formula["ans = fact[totalPairs] * denomInv * max(1, oddCount) mod (10^9+7)"]
    Formula --> End(["Return ans"])
```

---

## Complexity Analysis

- **Time Complexity**:
  - `initialize(s)`: $\mathcal{O}(26 \cdot n)$ where $n = |s| \le 10^5$.
  - `answerQuery(l, r)`: $\mathcal{O}(26) = \mathcal{O}(1)$ per query ($q \le 10^5$).
- **Space Complexity**: $\mathcal{O}(26 \cdot n)$
  - Stores the $26 \times (n + 1)$ prefix frequency `Int32Array`s and factorial / inverse factorial tables.

---

## JavaScript Solution

- View the implementation: [maximumPalindromes.js](../Javascript/maximumPalindromes.js)
