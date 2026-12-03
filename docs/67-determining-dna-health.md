# Determining DNA Health

## Problem Overview

Given $n$ beneficial gene strings $\text{genes} = [g_0, g_1, \dots, g_{n-1}]$ (not necessarily distinct) with corresponding integer health values $\text{health} = [h_0, h_1, \dots, h_{n-1}]$, and $s$ DNA strand queries `(first, last, d)`:
- A DNA strand $d$ accumulates $+h_i$ for **every occurrence** (including overlapping ones) of gene $g_i$ in $d$, restricted to indices $\text{first} \le i \le \text{last}$.
- Find and print the **minimum** and **maximum** total health across all $s$ DNA strands.

### Constraints
- $1 \le n, s \le 10^5$
- $0 \le h_i \le 10^7$
- $0 \le \text{first} \le \text{last} < n$
- $1 \le \sum |g_i| + \sum |d| \le 2 \times 10^6$
- Each $g_i$ and $d$ consists of lowercase English letters `'a'`–`'z'`.

### Sample
- `genes = ["a", "b", "c", "aa", "d", "b"]`, `health = [1, 2, 3, 4, 5, 6]`
- Strands:
  1. `(1, 5, "caaab")` $\to$ matches `c` (3), `aa` (4), `aa` (4), `b` (2 + 6) = **19**
  2. `(0, 4, "xyz")` $\to$ **0**
  3. `(2, 4, "bcdybc")` $\to$ `b` (not in `[2,4]`), `c` (3 + 3), `d` (5) = **11**
- Output: `"0 19"`

---

## Visual Intuition: Aho-Corasick + Offline Fenwick Sweep

Naively checking every gene in `[first, last]` per strand takes $\mathcal{O}(s \cdot \sum |d|)$, while walking Aho-Corasick dictionary links (`dictLink`) at every character can still degrade to $\mathcal{O}((\sum |d|) \sqrt{\sum |g|})$ on chains like `"a", "aa", "aaa", ...`.

Instead, we invert the problem using **Aho-Corasick Failure Tree + Offline Prefix Sweep**:

1. **Build the Aho-Corasick Automaton**: Insert all $n$ genes into a flat-array Trie, compute failure links `fail[u]`, and complete missing transitions so every character step is an $\mathcal{O}(1)$ DFA transition.
2. **Failure Tree Euler Tour**: In the failure tree (`fail[u] -> u`), a state $v$ matches gene $i$ if and only if $\text{endNode}[i]$ is an ancestor of $v$. Running an iterative DFS produces intervals $[\text{tin}[u], \text{tout}[u]]$ so every node's failure subtree becomes a contiguous range.
3. **Offline Prefix Split**: Split each range query $[\text{first}, \text{last}]$ into:
   $$\text{health}([\text{first}, \text{last}]) = \text{prefix}(\text{last}) - \text{prefix}(\text{first} - 1)$$
4. **Sweep Gene Indices $0 \dots n - 1$**:
   - Range-add $+h_i$ onto $[\text{tin}[\text{endNode}[i]], \text{tout}[\text{endNode}[i]]]$ in a Fenwick Tree (`BigInt64Array` to prevent 53-bit overflow).
   - For each strand event at index $i$, walk $d$ through the automaton and sum `bitQuery(tin[state])`—completely eliminating dictionary-link walks.

![Determining DNA Health Diagram](../assets/determining-dna-health.svg)

---

## Flowchart

```mermaid
flowchart TD
    Start(["Start determiningDnaHealth(genes, health, strands)"]) --> BuildAC["Build Aho-Corasick DFA over genes"]
    BuildAC --> Euler["Compute iterative Euler Tour [tin, tout] on failure tree"]
    Euler --> Events["Attach offline events at (last, +1) and (first - 1, -1)"]
    Events --> Sweep["For i = 0 to n - 1"]
    Sweep --> BitAdd["BIT RangeAdd(+health[i]) on [tin[endNode[i]], tout[endNode[i]]]"]
    BitAdd --> QueryLoop["For each event at i: walk strand d, sum bitQuery(tin[state])"]
    QueryLoop --> UpdateAns["strandHealth[q] += sign * sum"]
    UpdateAns --> Sweep
    Sweep -- Done --> MinMax["Compute minHealth and maxHealth across strands"]
    MinMax --> End(["End"])
```

---

## Complexity Analysis

- **Time Complexity**: $\mathcal{O}\left(\left(\sum |g_i| + \sum |d_q|\right) \log\left(\sum |g_i|\right)\right)$
  - Each gene performs two Fenwick updates; each DNA strand is walked at most twice (`first - 1` and `last`), doing one $\mathcal{O}(\log M)$ Fenwick query per character.
- **Space Complexity**: $\mathcal{O}\left(26 \cdot \sum |g_i| + s\right)$
  - Flat `Int32Array` transitions, Euler Tour arrays, and `BigInt64Array` Fenwick Tree / strand sums.

---

## JavaScript Solution

- View the implementation: [determiningDnaHealth.js](../Javascript/determiningDnaHealth.js)
