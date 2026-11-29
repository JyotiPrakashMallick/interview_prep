# Super Reduced String

## Problem Overview

Given a string of lowercase letters in the range `ascii['a'..'z']`, repeatedly delete adjacent matching pairs of characters until no adjacent duplicates remain. If the resulting string becomes empty, return `'Empty String'`.

### Constraints
- $1 \le \text{length of } s \le 100$
- $s$ consists of English lowercase letters.

### Examples
- $s = \text{"aab"} \to \text{"b"}$ (pair `"aa"` removed).
- $s = \text{"abba"} \to \text{"aa"} \to \text{""} \to \text{"Empty String"}$.
- $s = \text{"aaabccddd"} \to \text{"abd"}$.

---

## Visual Intuition: Stack-Based Cancellation

Instead of repeatedly rescanning and rebuilding strings in $\mathcal{O}(n^2)$ time, we can use a **Stack** data structure to cancel adjacent duplicates in a single $\mathcal{O}(n)$ linear pass.

1. Iterate character by character.
2. If the current character matches the character currently on the top of the stack, we have discovered an adjacent pair! Pop the top character from the stack (both characters are annihilated).
3. If the current character is different from the top of the stack (or the stack is empty), push it onto the stack.
4. After traversing the whole string:
   - If the stack is empty, return `'Empty String'`.
   - Otherwise, join the stack elements together to produce the reduced string.

![Super Reduced String Diagram](../assets/super-reduced-string.svg)

---

## Flowchart

```mermaid
flowchart TD
    Start(["Start superReducedString(s)"]) --> Init["Initialize stack = []"]
    Init --> Loop{"More characters in s?"}
    Loop -- Yes --> Check{"stack not empty AND stack.top == char?"}
    Check -- Yes --> Pop["stack.pop() (Annihilate pair)"]
    Check -- No --> Push["stack.push(char)"]
    Pop --> Loop
    Push --> Loop
    Loop -- No --> EmptyCheck{"stack.length == 0?"}
    EmptyCheck -- Yes --> ReturnEmpty["Return 'Empty String'"]
    EmptyCheck -- No --> ReturnJoined["Return stack.join('')"]
    ReturnEmpty --> End(["End"])
    ReturnJoined --> End
```

---

## Complexity Analysis

- **Time Complexity**: $\mathcal{O}(n)$
  - Each character in the string is pushed onto the stack at most once and popped at most once.
- **Space Complexity**: $\mathcal{O}(n)$
  - In the worst case (when no adjacent characters match, e.g., `"abcdef"`), the stack holds all $n$ characters.

---

## JavaScript Solution

- View the implementation: [superReducedString.js](../Javascript/superReducedString.js)
