# Caesar Cipher

## Problem Overview

Julius Caesar protected confidential messages by rotating each letter forward in the alphabet by a fixed integer factor $k$:
- If a shift goes past the end of the alphabet (`'z'` or `'Z'`), it wraps around to the beginning (`'a'` or `'A'`).
- The case of each letter must be preserved (lowercase stays lowercase, uppercase stays uppercase).
- Non-alphabetical characters (digits, symbols, hyphens, spaces) remain unencrypted.

### Constraints
- $1 \le n \le 100$ (length of string $s$)
- $0 \le k \le 100$ (rotation factor)
- $s$ is a valid ASCII string without spaces.

### Examples
- Cleartext: `"middle-Outz"`, $k = 2$ $\to$ Encrypted: `"okffng-Qwvb"`
- Cleartext: `"There's-a-starman-waiting-in-the-sky"`, $k = 3$ $\to$ Encrypted: `"Wkhuh'v-d-vwdupdq-zdlwlqj-lq-wkh-vnb"`

---

## Visual Intuition: Modular Shift

Since the English alphabet has $26$ letters, rotating by $26$ positions leaves letters unchanged. Therefore, we first normalize the shift:
$$\text{shift} = k \pmod{26}$$

Each alphabetical letter is converted using 0-based modular indexing:
- **Lowercase (`'a'` .. `'z'`)**:
  $$\text{newChar} = \text{chr}\left( ((\text{ord}(c) - 97 + \text{shift}) \bmod 26) + 97 \right)$$
- **Uppercase (`'A'` .. `'Z'`)**:
  $$\text{newChar} = \text{chr}\left( ((\text{ord}(c) - 65 + \text{shift}) \bmod 26) + 65 \right)$$
- All other characters pass through unmodified.

![Caesar Cipher Diagram](../assets/caesar-cipher.svg)

---

## Flowchart

```mermaid
flowchart TD
    Start(["Start caesarCipher(s, k)"]) --> Norm["shift = k % 26, result = []"]
    Norm --> Loop{"More characters in s?"}
    Loop -- Yes --> CheckLower{"code >= 97 && code <= 122?"}
    CheckLower -- Yes --> ShiftLower["result.push(((code - 97 + shift) % 26) + 97)"]
    CheckLower -- No --> CheckUpper{"code >= 65 && code <= 90?"}
    CheckUpper -- Yes --> ShiftUpper["result.push(((code - 65 + shift) % 26) + 65)"]
    CheckUpper -- No --> Keep["result.push(s[i])"]
    ShiftLower --> Loop
    ShiftUpper --> Loop
    Keep --> Loop
    Loop -- No --> ReturnRes["Return result.join('')"]
    ReturnRes --> End(["End"])
```

---

## Complexity Analysis

- **Time Complexity**: $\mathcal{O}(n)$
  - Single pass through the string $s$ of length $n$. Each character undergoes $\mathcal{O}(1)$ arithmetic.
- **Space Complexity**: $\mathcal{O}(n)$
  - To store and construct the encrypted string.

---

## JavaScript Solution

- View the implementation: [caesarCipher.js](../Javascript/caesarCipher.js)
