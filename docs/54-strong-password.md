# Strong Password

## Problem Overview

Louise wants to ensure her password meets security criteria. A password is considered strong if:
1. Its length is at least $6$.
2. It contains at least one digit (`0123456789`).
3. It contains at least one lowercase English letter (`abcdefghijklmnopqrstuvwxyz`).
4. It contains at least one uppercase English letter (`ABCDEFGHIJKLMNOPQRSTUVWXYZ`).
5. It contains at least one special character from the set: `!@#$%^&*()-+`.

Given a password of length $n$, determine the **minimum number of characters** she must add to make it strong.

### Constraints
- $1 \le n \le 100$
- Password consists of digits, lowercase/uppercase English letters, and special characters.

### Examples
- `password = "2bbbb"`, $n = 5$: Missing uppercase and special character (2 types missing), and needs 1 more character for length $\ge 6$. Adding 2 characters (e.g., `'A'#`) satisfies both criteria $\to$ answer is **2**.
- `password = "2bb#A"`, $n = 5$: Has all 4 character types, but length is 5. Needs 1 character $\to$ answer is **1**.

---

## Visual Intuition: Dual Constraints

There are two constraints to satisfy:
1. **Type Constraint**: We must add at least $T_{\text{missing}}$ characters so that every required character category is represented ($0 \le T_{\text{missing}} \le 4$).
2. **Length Constraint**: The final length must be $\ge 6$, which means we must add at least $\max(0, 6 - n)$ characters.

Since each character we add to fulfill a missing character category also increases the total length of the password by $1$, these additions overlap completely. Therefore:

$$\text{Minimum Characters to Add} = \max(T_{\text{missing}}, 6 - n)$$

![Strong Password Diagram](../assets/strong-password.svg)

---

## Flowchart

```mermaid
flowchart TD
    Start(["Start minimumNumber(n, password)"]) --> Scan["Iterate chars and flag digit, lower, upper, special"]
    Scan --> CountMissing["missingTypes = count of missing flags (0 to 4)"]
    CountMissing --> ComputeAns["ans = max(missingTypes, 6 - n)"]
    ComputeAns --> ReturnAns["Return ans"]
    ReturnAns --> End(["End"])
```

---

## Complexity Analysis

- **Time Complexity**: $\mathcal{O}(n)$
  - A single pass over the password of length $n$ to inspect each character.
- **Space Complexity**: $\mathcal{O}(1)$
  - Only boolean flags and counters are maintained.

---

## JavaScript Solution

- View the implementation: [strongPassword.js](../Javascript/strongPassword.js)
