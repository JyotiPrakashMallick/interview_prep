# Highest Value Palindrome

## Problem Overview

Given an $n$-digit numeric string $s$ and a budget of at most $k$ single-digit replacements, produce the **largest possible palindromic number string** without altering its length (leading zeros like `"0110"` are preserved). If creating a palindrome within $k$ changes is impossible, return `"-1"`.

### Constraints
- $0 < n \le 10^5$
- $0 \le k \le 10^5$
- $s$ consists solely of digits `'0'`–`'9'`.

### Examples
- $s = \text{"1231"}$, $k = 3$ $\to$ `"9339"` (3 changes).
- $s = \text{"12321"}$, $k = 1$ $\to$ `"12921"` (1 change to middle digit).
- $s = \text{"092282"}$, $k = 3$ $\to$ `"992299"`.
- $s = \text{"0011"}$, $k = 1$ $\to$ `"-1"` (needs at least 2 changes).

---

## Visual Intuition: Two-Pass Greedy Upgrade

A single pass cannot know ahead of time how much budget must be reserved to fix later mismatches. Splitting into **two passes** makes the greedy choice exact:

1. **Pass 1 (Minimum Repair)**:
   Walk pairs $(i, n - 1 - i)$ for $0 \le i < \lfloor n / 2 \rfloor$. Whenever $s[i] \ne s[n - 1 - i]$, set both to $\max(s[i], s[n - 1 - i])$, decrement $k$, and record `changed[i] = 1`. If $k < 0$, return `"-1"`.
2. **Pass 2 (Outside-In Maximization to `'9'`)**:
   Walk from $i = 0$ inward (most significant digits first). If $s[i] \ne \text{'9'}$:
   - If `changed[i] === 1`, $1$ change was already spent on this pair in Pass 1, so upgrading **both** sides to `'9'` costs only **$1$ additional** change.
   - If `changed[i] === 0`, neither side was edited yet, so upgrading both to `'9'` costs **$2$ additional** changes.
   - Apply the upgrade whenever remaining $k \ge \text{needed}$.
3. **Middle Digit**: If $n$ is odd and $k \ge 1$ after Pass 2, upgrade the center digit $s[\lfloor n / 2 \rfloor]$ to `'9'`.

![Highest Value Palindrome Diagram](../assets/highest-value-palindrome.svg)

---

## Flowchart

```mermaid
flowchart TD
    Start(["Start highestValuePalindrome(s, n, k)"]) --> Pass1["Pass 1: For i = 0..half-1, match mismatches to max(L, R), mark changed[i]=1, k--"]
    Pass1 --> Budget{"k < 0?"}
    Budget -- Yes --> RetFail["Return '-1'"]
    Budget -- No --> Pass2["Pass 2: For i = 0..half-1, if arr[i] != '9' check needed = changed[i] ? 1 : 2"]
    Pass2 --> CanUp{"k >= needed?"}
    CanUp -- Yes --> Upgrade["Set arr[i] = arr[n-1-i] = '9', k -= needed"]
    CanUp -- No --> NextI["Next i"]
    Upgrade --> NextI
    NextI --> MidCheck{"n is odd AND k >= 1?"}
    MidCheck -- Yes --> SetMid["arr[half] = '9'"]
    MidCheck -- No --> RetRes["Return arr.join('')"]
    SetMid --> RetRes
    RetFail --> End(["End"])
    RetRes --> End
```

---

## Complexity Analysis

- **Time Complexity**: $\mathcal{O}(n)$
  - Two linear passes across $\lfloor n / 2 \rfloor$ pairs ($n \le 10^5$).
- **Space Complexity**: $\mathcal{O}(n)$
  - Mutable character array of length $n$ and `Uint8Array` of $\lfloor n / 2 \rfloor$ flags.

---

## JavaScript Solution

- View the implementation: [highestValuePalindrome.js](../Javascript/highestValuePalindrome.js)
