# Gemstones

## Problem Overview

There is a collection of $n$ rocks, where each rock contains various minerals designated by lowercase English letters (`a-z`). A mineral may appear multiple times in the same rock.

A mineral is called a **gemstone** if it occurs **at least once in every rock** in the collection. Given the list of mineral strings `arr`, return the number of distinct gemstone types.

### Constraints
- $1 \le n \le 100$
- $1 \le |\text{arr}[i]| \le 100$
- Each $\text{arr}[i]$ contains only lowercase Latin letters (`'a'`–`'z'`).

### Examples
- `arr = ['abc', 'abc', 'bc']` $\to$ `'b'` and `'c'` appear in every rock $\to$ **2**
- `arr = ['abcdde', 'baccd', 'eeabg']` $\to$ `'a'` and `'b'` appear in every rock $\to$ **2**

---

## Visual Intuition: Bitmask Intersection

Since there are only $26$ possible minerals (`'a'` through `'z'`), we can represent the set of minerals in any rock as a **26-bit integer bitmask** instead of allocating a `Set` per rock:

1. For each rock string, set bit `charCode - 97` using bitwise OR (`rockMask |= 1 << (code - 97)`). Duplicate occurrences in the same rock naturally leave that bit as `1`.
2. Initialize `commonMask = (1 << 26) - 1` (all $26$ bits on) and intersect each rock's mask with `commonMask &= rockMask`.
3. If `commonMask` ever becomes `0`, no mineral exists in all rocks—return `0` immediately.
4. Count the remaining `1`-bits in `commonMask` via Brian Kernighan's bit-clearing trick (`commonMask &= commonMask - 1`).

![Gemstones Diagram](../assets/gemstones.svg)

---

## Flowchart

```mermaid
flowchart TD
    Start(["Start gemstones(arr)"]) --> Init["commonMask = (1 << 26) - 1"]
    Init --> RockLoop{"More rocks in arr?"}
    RockLoop -- Yes --> BuildMask["rockMask = 0; set bit (code - 97) for each char"]
    BuildMask --> Intersect["commonMask &= rockMask"]
    Intersect --> ZeroCheck{"commonMask === 0?"}
    ZeroCheck -- Yes --> ReturnZero["Return 0"]
    ZeroCheck -- No --> RockLoop
    RockLoop -- No --> PopCount["Count set bits in commonMask via x &= x - 1"]
    PopCount --> ReturnCount["Return count"]
    ReturnZero --> End(["End"])
    ReturnCount --> End
```

---

## Complexity Analysis

- **Time Complexity**: $\mathcal{O}(N \cdot L)$
  - Scans every character across $N$ rocks of average length $L$ ($N, L \le 100$), followed by at most $26$ iterations to count the surviving bits.
- **Space Complexity**: $\mathcal{O}(1)$
  - Uses only scalar integer bitmasks (`commonMask`, `rockMask`), requiring zero extra sets or arrays.

---

## JavaScript Solution

- View the implementation: [gemstones.js](../Javascript/gemstones.js)
