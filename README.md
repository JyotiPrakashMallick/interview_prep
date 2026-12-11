# 🎯 Coding Interview Preparation Handbook

Welcome to the **Coding Interview Preparation** guide! This repository is carefully crafted to help candidates master algorithmic problem-solving and technical coding interviews through clean code, intuitive visual breakdowns, embedded animated cartoon diagrams, rigorous decision flowcharts, and exact mathematical Time & Space complexity formulations.

---

## 📌 Repository Mission & Objectives

1. **Intuitive Visual Mental Models**: Replace walls of text with memorable animated cartoon diagrams and flowcharts for every single problem.
2. **Systematic Complexity Proofs**: Provide exact mathematical formulas for Big-O Time Complexity ($T(n)$) and Space Complexity ($S(n)$).
3. **Structured Interview Decision Trees**: Model algorithmic branching, base cases, and edge case handling with GitHub-rendered Mermaid flowcharts.
4. **Optimized Solutions**: Provide clean, tested JavaScript implementations with benchmarked comparisons (e.g., Brute Force vs. Hash Maps).
5. **Modular Architecture**: Each problem has its own dedicated documentation page in [`docs/`](docs/) with full explanations, interactive diagrams, and direct links to solution code.

---

## 📚 Complete Problem Directory & Quick Navigation

Click on any problem name below to open its dedicated documentation page with cartoon animations, Mermaid decision flowcharts, and detailed complexity proofs:

| # | Problem | Domain / Pattern | Time Complexity $T(n)$ | Space Complexity $S(n)$ | Cartoon | Problem Guide | Solution Code |
|---|---|---|:---:|:---:|:---:|:---:|---|
| 1 | **Cats and a Mouse** | Math / 1D Distance | $\mathcal{O}(1)$ | $\mathcal{O}(1)$ | 🐱 🐭 🐱 | [📖 View Guide](docs/01-cats-and-a-mouse.md) | [`catsAndMouse.js`](Javascript/catsAndMouse.js) |
| 2 | **Day of the Programmer** | Calendar / Modular Arithmetic | $\mathcal{O}(1)$ | $\mathcal{O}(1)$ | ⏳ 🇷🇺 📅 | [📖 View Guide](docs/02-day-of-the-programmer.md) | [`dayOfProgrammerWay1.js`](Javascript/dayOfProgrammerWay1.js) & [`dayOfProgrammerWay2.js`](Javascript/dayOfProgrammerWay2.js) |
| 3 | **Divisible Sum Pairs** | Remainder Hashing / Two Pointers | $\mathcal{O}(n)$ | $\mathcal{O}(k)$ | 💖 🔢 ➗ | [📖 View Guide](docs/03-divisible-sum-pairs.md) | [`divisibleSumPairs.js`](Javascript/divisibleSumPairs.js) |
| 4 | **Drawing Book** | Math / Symmetrical Page Flipping | $\mathcal{O}(1)$ | $\mathcal{O}(1)$ | 📖 ⏩ ⏪ | [📖 View Guide](docs/04-drawing-book.md) | [`drawingBook.js`](Javascript/drawingBook.js) |
| 5 | **Electronics Shop** | Search Space / Two Pointers | $\mathcal{O}(n \cdot m)$ | $\mathcal{O}(1)$ | ⌨️ 💾 💵 | [📖 View Guide](docs/05-electronics-shop.md) | [`electronicsShop.js`](Javascript/electronicsShop.js) |
| 6 | **Migratory Birds** | Frequency Array / Tie-Breaking | $\mathcal{O}(n)$ | $\mathcal{O}(1)$ | 🦅 👑 📊 | [📖 View Guide](docs/06-migratory-birds.md) | [`migratoryBirds.js`](Javascript/migratoryBirds.js) & [`migratoryBirdsWithLessComplexity.js`](Javascript/migratoryBirdsWithLessComplexity.js) |
| 7 | **Sales by Match** | Frequency Map / Pairing Division | $\mathcal{O}(n)$ | $\mathcal{O}(u)$ | 🧦 🧺 ❤️ | [📖 View Guide](docs/07-sales-by-match.md) | [`salesByMatch.js`](Javascript/salesByMatch.js) |
| 8 | **Palindrome Verification** | Two Pointers / String Reversal | $\mathcal{O}(n)$ | $\mathcal{O}(1)$ | 🪞 ✨ 🔄 | [📖 View Guide](docs/08-palindrome-verification.md) | [`validatePalidrom.js`](Javascript/validatePalidrom.js) & [`validatePalidromUsingFor.js`](Javascript/validatePalidromUsingFor.js) |
| 9 | **Prime Number Validator** | Math / Square Root Boundary | $\mathcal{O}(\sqrt{N})$ | $\mathcal{O}(1)$ | 🛡️ 👑 🔢 | [📖 View Guide](docs/09-prime-number-validator.md) | [`validatePrimeNumber.js`](Javascript/validatePrimeNumber.js) |
| 10 | **2D Hourglass Max Sum** | 2D Arrays / Fixed Window Convolution | $\mathcal{O}(1)$ | $\mathcal{O}(1)$ | ⏳ 🪟 🏆 | [📖 View Guide](docs/10-hourglass-max-sum.md) | [`hourGalss.js`](Javascript/hourGalss.js) |
| 11 | **Military Time Conversion** | String Slicing / Modulo Arithmetic | $\mathcal{O}(1)$ | $\mathcal{O}(1)$ | ⏰ ☀️ 🪖 | [📖 View Guide](docs/11-military-time-conversion.md) | [`militaryTimeConverstion.js`](Javascript/militaryTimeConverstion.js) |
| 12 | **First Duplicate Occurrence** | Hash Set / Sliding Membership | $\mathcal{O}(n)$ | $\mathcal{O}(n)$ | 🔍 🎟️ 🚨 | [📖 View Guide](docs/12-first-duplicate-occurrence.md) | [`problemNew.js`](Javascript/problemNew.js) & [`problenNewSet.js`](Javascript/problenNewSet.js) |
| 13 | **Bracket Combinations** | Catalan Numbers / Divide & Conquer | $\mathcal{O}\left(\frac{4^n}{n^{3/2}}\right)$ | $\mathcal{O}(n)$ | 🎋 🎭 🏆 | [📖 View Guide](docs/13-bracket-combinations.md) | [`bracket.js`](Javascript/bracket.js) |
| 14 | **Reverse Array / String** | In-Place Two Pointers / Iteration | $\mathcal{O}(n)$ | $\mathcal{O}(1)$ | 🔄 🤸 📦 | [📖 View Guide](docs/14-reverse-array-or-string.md) | [`reverseString.js`](Javascript/reverseString.js) |
| 15 | **Character Frequency Count** | Hash Map / Occurrence Counting | $\mathcal{O}(n)$ | $\mathcal{O}(u)$ | 🍌 📊 🔤 | [📖 View Guide](docs/15-character-frequency-count.md) | [`chharCount.js`](Javascript/chharCount.js) |
| 16 | **Cyclic Permutation Digits** | Number Theory / Anagram Sorting | $\mathcal{O}(N \cdot D \log D)$ | $\mathcal{O}(D)$ | 🔢 ⚡ 🔀 | [📖 View Guide](docs/16-cyclic-permutation-digits.md) | [`question.js`](Javascript/question.js) & [`sixDigit.js`](Javascript/sixDigit.js) |
| 17 | **Counting Valleys** | Path Traversal / Sea-Level Tracking | $\mathcal{O}(n)$ | $\mathcal{O}(1)$ | 🥾 🌊 🏔️ | [📖 View Guide](docs/17-counting-valleys.md) | [`countingValleys.js`](Javascript/countingValleys.js) |
| 18 | **Extra Long Factorials** | Arbitrary-Precision Math / BigInt | $\mathcal{O}(n^2)$ | $\mathcal{O}(n \log n)$ | 💥 🦸 🔢 | [📖 View Guide](docs/18-extra-long-factorials.md) | [`extraLongFactorials.js`](Javascript/extraLongFactorials.js) |
| 19 | **Non-Divisible Subset** | Remainder Bucketing / Greedy Choice | $\mathcal{O}(n + k)$ | $\mathcal{O}(k)$ | ⚔️ 🥊 🛡️ | [📖 View Guide](docs/19-non-divisible-subset.md) | [`nonDivisibleSubset.js`](Javascript/nonDivisibleSubset.js) |
| 20 | **Queen's Attack II** | 8-Direction Ray-Casting / Distance Trimming | $\mathcal{O}(k)$ | $\mathcal{O}(1)$ | 👑 ♟️ 🏹 | [📖 View Guide](docs/20-queens-attack-2.md) | [`queensAttack.js`](Javascript/queensAttack.js) |
| 21 | **Taum and B'day** | Math / Cost Arbitrage & BigInt | $\mathcal{O}(1)$ | $\mathcal{O}(1)$ | 🎁 🪄 🤍 | [📖 View Guide](docs/21-taum-and-bday.md) | [`taumBday.js`](Javascript/taumBday.js) |
| 22 | **Modified Kaprekar Numbers** | Number Theory / Digit Splitting | $\mathcal{O}((q-p) \cdot d)$ | $\mathcal{O}(k)$ | ✂️ 🔢 ➕ | [📖 View Guide](docs/22-kaprekar-numbers.md) | [`kaprekarNumbers.js`](Javascript/kaprekarNumbers.js) |
| 23 | **Beautiful Triplets** | Hash Map / Frequency Counting | $\mathcal{O}(n)$ | $\mathcal{O}(n)$ | 💎 🦘 🔢 | [📖 View Guide](docs/23-beautiful-triplets.md) | [`beautifulTriplets.js`](Javascript/beautifulTriplets.js) |
| 24 | **Minimum Distances** | Hash Map / Last-Seen Index | $\mathcal{O}(n)$ | $\mathcal{O}(n)$ | 📏 👯 🔍 | [📖 View Guide](docs/24-minimum-distances.md) | [`minimumDistances.js`](Javascript/minimumDistances.js) |
| 25 | **Halloween Sale** | Simulation / Clamped Arithmetic Sequence | $\mathcal{O}(s / m)$ | $\mathcal{O}(1)$ | 🎃 🎮 💰 | [📖 View Guide](docs/25-halloween-sale.md) | [`halloweenSale.js`](Javascript/halloweenSale.js) |
| 26 | **The Time in Words** | String Building / Lookup Table | $\mathcal{O}(1)$ | $\mathcal{O}(1)$ | 🕔 🔤 🗣️ | [📖 View Guide](docs/26-time-in-words.md) | [`timeInWords.js`](Javascript/timeInWords.js) |
| 27 | **Chocolate Feast** | Simulation / Wrapper Exchange | $\mathcal{O}(\log_m(n/c))$ | $\mathcal{O}(1)$ | 🍫 🔁 🎁 | [📖 View Guide](docs/27-chocolate-feast.md) | [`chocolateFeast.js`](Javascript/chocolateFeast.js) |
| 28 | **Service Lane** | Array / Range Minimum | $\mathcal{O}(t \cdot L)$ | $\mathcal{O}(t)$ | 🚗 🛣️ 📉 | [📖 View Guide](docs/28-service-lane.md) | [`serviceLane.js`](Javascript/serviceLane.js) |
| 29 | **Lisa's Workbook** | Simulation / Page Range Check | $\mathcal{O}(\sum \lceil a_i / k \rceil)$ | $\mathcal{O}(1)$ | 📒 📄 ⭐ | [📖 View Guide](docs/29-lisas-workbook.md) | [`lisasWorkbook.js`](Javascript/lisasWorkbook.js) |
| 30 | **Flatland Space Stations** | Sorting / Gap Midpoints | $\mathcal{O}(m \log m)$ | $\mathcal{O}(1)$ | 🚀 🏙️ 📏 | [📖 View Guide](docs/30-flatland-space-stations.md) | [`flatlandSpaceStations.js`](Javascript/flatlandSpaceStations.js) |
| 31 | **Fair Rations** | Greedy / Parity Propagation | $\mathcal{O}(N)$ | $\mathcal{O}(1)$ | 🍞 👑 ⚖️ | [📖 View Guide](docs/31-fair-rations.md) | [`fairRations.js`](Javascript/fairRations.js) |
| 32 | **Cavity Map** | 2D Matrix / 4-Neighbor Comparison | $\mathcal{O}(n^2)$ | $\mathcal{O}(n^2)$ | 🕳️ 🗺️ ❌ | [📖 View Guide](docs/32-cavity-map.md) | [`cavityMap.js`](Javascript/cavityMap.js) |
| 33 | **Manasa and Stones** | Combinatorics / Closed-Form Sum | $\mathcal{O}(n)$ | $\mathcal{O}(n)$ | 🪨 💎 🌲 | [📖 View Guide](docs/33-manasa-and-stones.md) | [`manasaAndStones.js`](Javascript/manasaAndStones.js) |
| 34 | **The Grid Search** | 2D Sliding Window / Substring Matching | $\mathcal{O}(R \cdot C)$ avg | $\mathcal{O}(1)$ | 🔎 🗺️ 🎯 | [📖 View Guide](docs/34-the-grid-search.md) | [`gridSearch.js`](Javascript/gridSearch.js) |
| 35 | **Happy Ladybugs** | Frequency Map / Permutation Invariant | $\mathcal{O}(n)$ | $\mathcal{O}(1)$ | 🐞 🔀 🏁 | [📖 View Guide](docs/35-happy-ladybugs.md) | [`happyLadybugs.js`](Javascript/happyLadybugs.js) |
| 36 | **Strange Counter** | Geometric Progression / Cycle Doubling | $\mathcal{O}(\log t)$ | $\mathcal{O}(1)$ | ⏱️ 📉 🚀 | [📖 View Guide](docs/36-strange-counter.md) | [`strangeCounter.js`](Javascript/strangeCounter.js) |
| 37 | **Organizing Containers of Balls** | Invariant Matching / Multiset Sorting | $\mathcal{O}(n^2)$ | $\mathcal{O}(n)$ | ⚖️ 📦 🔮 | [📖 View Guide](docs/37-organizing-containers-of-balls.md) | [`organizingContainers.js`](Javascript/organizingContainers.js) |
| 38 | **Encryption** | Grid Transposition / Math Simulation | $\mathcal{O}(L)$ | $\mathcal{O}(L)$ | 🔐 📐 🔠 | [📖 View Guide](docs/38-encryption.md) | [`encryption.js`](Javascript/encryption.js) |
| 39 | **Bigger is Greater** | Next Lexicographical Permutation / Narayana Pandita | $\mathcal{O}(n)$ | $\mathcal{O}(n)$ | 🔤 🔀 🔝 | [📖 View Guide](docs/39-bigger-is-greater.md) | [`biggerIsGreater.js`](Javascript/biggerIsGreater.js) |
| 40 | **3D Surface Area** | 2D Grid Geometry / Exposed Face Analysis | $\mathcal{O}(H \cdot W)$ | $\mathcal{O}(1)$ | 🧊 🧱 📐 | [📖 View Guide](docs/40-3d-surface-area.md) | [`surfaceArea.js`](Javascript/surfaceArea.js) |
| 41 | **Absolute Permutation** | Number Theory / Block Swapping Invariant | $\mathcal{O}(n)$ | $\mathcal{O}(n)$ | 🔀 🔢 ⚖️ | [📖 View Guide](docs/41-absolute-permutation.md) | [`absolutePermutation.js`](Javascript/absolutePermutation.js) |
| 42 | **The Bomberman Game** | Grid Simulation / Period-4 Modulo Reduction | $\mathcal{O}(R \cdot C)$ | $\mathcal{O}(R \cdot C)$ | 💣 💥 🔄 | [📖 View Guide](docs/42-the-bomberman-game.md) | [`bomberMan.js`](Javascript/bomberMan.js) |
| 43 | **Ema's Supercomputer** | Geometric Enumeration / Disjoint Set Pairs | $\mathcal{O}(P^2)$ | $\mathcal{O}(P)$ | ➕ 🔬 ✖️ | [📖 View Guide](docs/43-two-pluses.md) | [`twoPluses.js`](Javascript/twoPluses.js) |
| 44 | **Larry's Array** | Group Theory / Permutation Inversion Parity | $\mathcal{O}(n^2)$ | $\mathcal{O}(1)$ | 🔁 🔢 ⚖️ | [📖 View Guide](docs/44-larrys-array.md) | [`larrysArray.js`](Javascript/larrysArray.js) |
| 45 | **Almost Sorted** | Array Comparison / Discrepancy Window | $\mathcal{O}(n \log n)$ | $\mathcal{O}(n)$ | 🔀 🔄 🎯 | [📖 View Guide](docs/45-almost-sorted.md) | [`almostSorted.js`](Javascript/almostSorted.js) |
| 46 | **Matrix Layer Rotation** | Concentric Ring Decomposition / Modulo Cycle | $\mathcal{O}(m \cdot n)$ | $\mathcal{O}(m \cdot n)$ | 🔄 🔲 📐 | [📖 View Guide](docs/46-matrix-rotation.md) | [`matrixRotation.js`](Javascript/matrixRotation.js) |
| 47 | **AND Product** | Bitwise Range Reduction / Common Binary Prefix | $\mathcal{O}(\log b)$ | $\mathcal{O}(1)$ | ⚡ 🔢 💡 | [📖 View Guide](docs/47-and-product.md) | [`andProduct.js`](Javascript/andProduct.js) |
| 48 | **Winning Lottery Ticket** | Bitmask Compression / Frequency Bucketing | $\mathcal{O}(L + 2^{2D})$ | $\mathcal{O}(2^D)$ | 🎟️ 🔟 🏆 | [📖 View Guide](docs/48-winning-lottery-ticket.md) | [`winningLotteryTicket.js`](Javascript/winningLotteryTicket.js) |
| 49 | **Xoring Ninja** | Per-Bit Contribution / OR × 2^(n-1) | $\mathcal{O}(n)$ | $\mathcal{O}(1)$ | 🥷 ⊕ 🔢 | [📖 View Guide](docs/49-xoring-ninja.md) | [`xoringNinja.js`](Javascript/xoringNinja.js) |
| 50 | **Cipher** | Sliding XOR Window / Prefix Decoding | $\mathcal{O}(n)$ | $\mathcal{O}(n)$ | 🔐 ⊕ 🪟 | [📖 View Guide](docs/50-cipher.md) | [`cipher.js`](Javascript/cipher.js) |
| 51 | **XOR Matrix** | Power-of-Two Jumps / Pascal's Triangle mod 2 | $\mathcal{O}(n \log m)$ | $\mathcal{O}(n)$ | 🧮 ⊕ 🚀 | [📖 View Guide](docs/51-xor-matrix.md) | [`xorMatrix.js`](Javascript/xorMatrix.js) |
| 52 | **Super Reduced String** | Stack / Adjacent Pair Cancellation | $\mathcal{O}(n)$ | $\mathcal{O}(n)$ | 🧵 ✂️ 🔤 | [📖 View Guide](docs/52-super-reduced-string.md) | [`superReducedString.js`](Javascript/superReducedString.js) |
| 53 | **CamelCase** | String / Uppercase Boundary Count | $\mathcal{O}(n)$ | $\mathcal{O}(1)$ | 🐪 🔤 🔢 | [📖 View Guide](docs/53-camelcase.md) | [`camelcase.js`](Javascript/camelcase.js) |
| 54 | **Strong Password** | String / Character Set & Length Check | $\mathcal{O}(n)$ | $\mathcal{O}(1)$ | 🔒 🛡️ 🔑 | [📖 View Guide](docs/54-strong-password.md) | [`strongPassword.js`](Javascript/strongPassword.js) |
| 55 | **Two Characters** | String / Pair Exhaustion & Alternation | $\mathcal{O}(|\Sigma|^2 \cdot n)$ | $\mathcal{O}(|\Sigma|)$ | 🔤 🔁 ✂️ | [📖 View Guide](docs/55-two-characters.md) | [`twoCharacters.js`](Javascript/twoCharacters.js) |
| 56 | **Caesar Cipher** | String / Modular Arithmetic Shift | $\mathcal{O}(n)$ | $\mathcal{O}(n)$ | 🏛️ 🔄 📜 | [📖 View Guide](docs/56-caesar-cipher.md) | [`caesarCipher.js`](Javascript/caesarCipher.js) |
| 57 | **Mars Exploration** | String / Periodic Modulo Comparison | $\mathcal{O}(n)$ | $\mathcal{O}(1)$ | 🚀 🔴 📡 | [📖 View Guide](docs/57-mars-exploration.md) | [`marsExploration.js`](Javascript/marsExploration.js) |
| 58 | **HackerRank in a String!** | Two Pointers / Greedy Subsequence Match | $\mathcal{O}(n)$ | $\mathcal{O}(1)$ | 🎯 🔤 🔍 | [📖 View Guide](docs/58-hackerrank-in-a-string.md) | [`hackerrankInString.js`](Javascript/hackerrankInString.js) |
| 59 | **Pangrams** | Bitmask / 26-Letter Alphabet Check | $\mathcal{O}(n)$ | $\mathcal{O}(1)$ | 🦊 🔤 ✅ | [📖 View Guide](docs/59-pangrams.md) | [`pangrams.js`](Javascript/pangrams.js) |
| 60 | **Weighted Uniform Strings** | String / Contiguous Run Weight Set | $\mathcal{O}(\|s\| + \|q\|)$ | $\mathcal{O}(\|s\| + \|q\|)$ | ⚖️ 🔤 🎯 | [📖 View Guide](docs/60-weighted-uniform-strings.md) | [`weightedUniformStrings.js`](Javascript/weightedUniformStrings.js) |
| 61 | **Separate the Numbers** | String / Prefix Enumeration & BigInt | $\mathcal{O}(n^2)$ | $\mathcal{O}(n)$ | 🔢 ✂️ 📈 | [📖 View Guide](docs/61-separate-the-numbers.md) | [`separateNumbers.js`](Javascript/separateNumbers.js) |
| 62 | **Funny String** | String / Symmetrical ASCII Differences | $\mathcal{O}(n)$ | $\mathcal{O}(1)$ | 😄 🪞 🔢 | [📖 View Guide](docs/62-funny-string.md) | [`funnyString.js`](Javascript/funnyString.js) |
| 63 | **Gemstones** | Bitmask / Set Intersection Across Strings | $\mathcal{O}(N \cdot L)$ | $\mathcal{O}(1)$ | 💎 🪨 ∩ | [📖 View Guide](docs/63-gemstones.md) | [`gemstones.js`](Javascript/gemstones.js) |
| 64 | **Alternating Characters** | Greedy / Adjacent Duplicate Run Count | $\mathcal{O}(n)$ | $\mathcal{O}(1)$ | 🔁 ✂️ 🔤 | [📖 View Guide](docs/64-alternating-characters.md) | [`alternatingCharacters.js`](Javascript/alternatingCharacters.js) |
| 65 | **Beautiful Binary String** | Greedy / Disjoint `"010"` Pattern Skip | $\mathcal{O}(n)$ | $\mathcal{O}(1)$ | 0️⃣ 1️⃣ ✂️ | [📖 View Guide](docs/65-beautiful-binary-string.md) | [`beautifulBinaryString.js`](Javascript/beautifulBinaryString.js) |
| 66 | **The Love-Letter Mystery** | Two Pointers / Mirrored ASCII Reduction | $\mathcal{O}(n)$ | $\mathcal{O}(1)$ | 💌 🪞 📉 | [📖 View Guide](docs/66-the-love-letter-mystery.md) | [`theLoveLetterMystery.js`](Javascript/theLoveLetterMystery.js) |
| 67 | **Determining DNA Health** | Aho-Corasick / Euler Tour + Offline Fenwick | $\mathcal{O}(L \log L)$ | $\mathcal{O}(26 \cdot L)$ | 🧬 🌳 🌲 | [📖 View Guide](docs/67-determining-dna-health.md) | [`determiningDnaHealth.js`](Javascript/determiningDnaHealth.js) |
| 68 | **Palindrome Index** | Two Pointers / First-Mismatch Branching | $\mathcal{O}(n)$ | $\mathcal{O}(1)$ | 🪞 ✂️ 🔢 | [📖 View Guide](docs/68-palindrome-index.md) | [`palindromeIndex.js`](Javascript/palindromeIndex.js) |
| 69 | **Anagram** | Frequency Array / Split-Half Cancellation | $\mathcal{O}(n)$ | $\mathcal{O}(1)$ | 🔀 🔤 📊 | [📖 View Guide](docs/69-anagram.md) | [`anagram.js`](Javascript/anagram.js) |
| 70 | **Making Anagrams** | Frequency Array / Symmetric Difference | $\mathcal{O}(\|s_1\| + \|s_2\|)$ | $\mathcal{O}(1)$ | ✂️ 🔤 ⚖️ | [📖 View Guide](docs/70-making-anagrams.md) | [`makingAnagrams.js`](Javascript/makingAnagrams.js) |
| 71 | **Game of Thrones - I** | Bitmask / XOR Parity Palindrome Check | $\mathcal{O}(n)$ | $\mathcal{O}(1)$ | 👑 🪞 ⊕ | [📖 View Guide](docs/71-game-of-thrones.md) | [`gameOfThrones.js`](Javascript/gameOfThrones.js) |
| 72 | **Two Strings** | Bitmask / 1-Character Substring Overlap | $\mathcal{O}(\|s_1\| + \|s_2\|)$ | $\mathcal{O}(1)$ | 🔤 🤝 🔍 | [📖 View Guide](docs/72-two-strings.md) | [`twoStrings.js`](Javascript/twoStrings.js) |
| 73 | **String Construction** | Bitmask / Distinct Character Cost | $\mathcal{O}(n)$ | $\mathcal{O}(1)$ | 🏗️ 🔤 💵 | [📖 View Guide](docs/73-string-construction.md) | [`stringConstruction.js`](Javascript/stringConstruction.js) |
| 74 | **Sherlock and the Valid String** | Frequency Map / Frequency-of-Frequencies | $\mathcal{O}(n)$ | $\mathcal{O}(1)$ | 🕵️ 📊 ✂️ | [📖 View Guide](docs/74-sherlock-and-valid-string.md) | [`sherlockAndValidString.js`](Javascript/sherlockAndValidString.js) |
| 75 | **Highest Value Palindrome** | Greedy / Two-Pass Palindrome Upgrade | $\mathcal{O}(n)$ | $\mathcal{O}(n)$ | 9️⃣ 🪞 💰 | [📖 View Guide](docs/75-highest-value-palindrome.md) | [`highestValuePalindrome.js`](Javascript/highestValuePalindrome.js) |
| 76 | **Sherlock and Anagrams** | Hash Map / Substring Frequency Signatures | $\mathcal{O}(n^2)$ | $\mathcal{O}(n^2)$ | 🔤 🧮 📊 | [📖 View Guide](docs/77-sherlock-and-anagrams.md) | [`sherlockAndAnagrams.js`](Javascript/sherlockAndAnagrams.js) |
| 77 | **Common Child** | Dynamic Programming / Longest Common Subsequence | $\mathcal{O}(|s_1| \cdot |s_2|)$ | $\mathcal{O}(\min(|s_1|, |s_2|))$ | 👶 🔤 📈 | [📖 View Guide](docs/78-common-child.md) | [`commonChild.js`](Javascript/commonChild.js) |

---

## 🚀 How to Practice with this Repository

1. **Browse the Problem Directory**: Use the table above to pick an algorithm or pattern you want to prepare.
2. **Review the Dedicated Guide**: Click **[📖 View Guide]** to open the problem's standalone markdown page with its:
   - Problem Statement and Edge Cases
   - Animated Cartoon Diagram (for intuitive mental modeling)
   - Decision Flowchart (step-by-step logic and condition branching)
   - Big-O Time & Space Complexity proofs
3. **Inspect & Run the Code**: Click the **Solution Code** link to inspect the commented JavaScript file, or run it locally using Node.js:
   ```bash
   node Javascript/queensAttack.js
   ```
4. **Implement Independently**: Try re-coding the solution from memory, articulating the Time and Space trade-offs aloud as you would in a real technical interview!
