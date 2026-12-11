# Common Child

## Problem Overview

Given two equal-length strings, find the length of their longest common child. A child is a subsequence: characters can be deleted, but the remaining characters must stay in their original order.

For example, `s1 = "ABCD"` and `s2 = "ABDC"` have longest common children `"ABC"` and `"ABD"`, so the answer is **3**.

### Constraints
- $1 \le |s_1|, |s_2| \le 5000$
- Both strings contain uppercase English letters (`A-Z`).

## Approach: Longest Common Subsequence

Use dynamic programming. Let `dp[j]` store the longest common subsequence length between the part of `s1` processed so far and the first `j` characters of `s2`.

For each new character in `s1`, scan `s2` from left to right. Save the old `dp[j]` as the diagonal value before overwriting it. If the characters match, set `dp[j] = diagonal + 1`; otherwise keep the larger of the value above (`dp[j]`) and the value to the left (`dp[j - 1]`).

Only the current row is needed. Put the shorter input string on the columns so the DP array uses the least memory.

![Common Child longest common subsequence diagram](../assets/common-child.svg)

```mermaid
flowchart TD
    Start["Initialize dp[0..shorterLength] to 0"] --> EachChar["For each character in the longer string"]
    EachChar --> Diagonal["Save old dp[j] as diagonal"]
    Diagonal --> Match{"Characters match?"}
    Match -- Yes --> Extend["dp[j] = diagonal + 1"]
    Match -- No --> Best["dp[j] = max(dp[j], dp[j - 1])"]
    Extend --> Next{"More columns?"}
    Best --> Next
    Next -- Yes --> Diagonal
    Next -- No --> Rows{"More characters?"}
    Rows -- Yes --> EachChar
    Rows -- No --> Return["Return dp[shorterLength]"]
```

## Complexity Analysis

- **Time:** $\mathcal{O}(|s_1| \cdot |s_2|)$.
- **Space:** $\mathcal{O}(\min(|s_1|, |s_2|))$ for the one-dimensional DP array.

## JavaScript Solution

- View the implementation: [commonChild.js](../Javascript/commonChild.js)
