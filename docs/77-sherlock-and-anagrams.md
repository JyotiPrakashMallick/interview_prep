# Sherlock and Anagrams

## Problem Overview

Given a lowercase string $s$, count the unordered pairs of substrings that are anagrams. A substring is identified by its positions, so two equal substrings at different positions are distinct.

For example, `s = "mom"` has the pairs `[m, m]` and `[mo, om]`, for a total of **2**.

### Constraints
- $1 \le q \le 10$
- $2 \le |s| \le 100$
- $s$ contains only lowercase English letters (`a-z`).

## Approach: Frequency Signatures

For each starting position, extend the substring one character at a time. Maintain its 26 letter counts and serialize those counts into a signature. Substrings with the same signature are anagrams.

When a signature has appeared $k$ times already, the current substring makes $k$ additional pairs with the earlier substrings. Add $k$ to the answer, then increment that signature's count. This counts unordered pairs once, when the later occurrence is visited.

![Sherlock and Anagrams frequency signature diagram](../assets/sherlock-and-anagrams.svg)

```mermaid
flowchart TD
    Start["Start with pairs = 0"] --> EachStart["For each substring start position"]
    EachStart --> Reset["Reset 26 letter counts; keep the shared signature map"]
    Reset --> Extend["Extend end position; increment its letter count"]
    Extend --> Signature["Build frequency signature"]
    Signature --> Add["Add prior count for signature to pairs"]
    Add --> Save["Increment signature count"]
    Save --> MoreEnd{"More end positions?"}
    MoreEnd -- Yes --> Extend
    MoreEnd -- No --> MoreStart{"More start positions?"}
    MoreStart -- Yes --> EachStart
    MoreStart -- No --> Return["Return pairs"]
```

## Complexity Analysis

- **Time:** $\mathcal{O}(n^2 \cdot 26) = \mathcal{O}(n^2)$, since each of the $\mathcal{O}(n^2)$ substrings builds a fixed-size 26-count signature.
- **Space:** $\mathcal{O}(n^2)$ in the worst case for stored distinct signatures.

## JavaScript Solution

- View the implementation: [sherlockAndAnagrams.js](../Javascript/sherlockAndAnagrams.js)
