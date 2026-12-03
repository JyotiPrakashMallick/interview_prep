/**
 * Problem: Determining DNA Health
 *
 * Given `n` genes with corresponding health values `health[0..n-1]`, and `s` DNA strands
 * `(first, last, d)`, each strand's total health is the sum of `health[i]` over all occurrences
 * (including overlapping ones) of genes `genes[i]` with `first <= i <= last` in `d`.
 * Find the minimum and maximum total health among all `s` strands.
 *
 * Key Insight (Aho-Corasick + Failure Tree Euler Tour + Offline Fenwick Sweep):
 * 1. Build an Aho-Corasick automaton (DFA-completed) over all `genes`.
 *    Each gene `i` terminates at trie node `endNode[i]`.
 * 2. In the failure tree (edges `fail[u] -> u`), a DNA state `v` matches gene `i` iff
 *    `endNode[i]` is an ancestor of `v`.
 * 3. Compute the iterative Euler Tour `[tin[u], tout[u]]` of the failure tree so that every
 *    node's subtree maps to a contiguous interval.
 * 4. Split every strand query `[first, last]` into two prefix events:
 *      +prefix(last)  and  -prefix(first - 1)   (if first > 0)
 * 5. Sweep `i` from `0` to `n - 1`:
 *    - Range-add `+health[i]` onto `[tin[endNode[i]], tout[endNode[i]]]` in a Fenwick Tree (`BigInt64Array`).
 *    - For each strand event at `i`, walk `d` through the AC DFA and sum `bitQuery(tin[state])`.
 *    This avoids walking long dictionary-link chains (e.g. `"a", "aa", "aaa", ...`) entirely.
 *
 * Time Complexity: O((sum |genes| + sum |d|) * log(sum |genes|))
 * Space Complexity: O((sum |genes|) * 26 + s)
 *
 * @param {string[]} genes - Array of n gene strings
 * @param {number[]} health - Array of n gene health values
 * @param {Array<[number, number, string]>} strands - Array of [first, last, d] queries
 * @returns {string} - "<minHealth> <maxHealth>"
 */
function determiningDnaHealth(genes, health, strands) {
    const n = genes.length;
    const s = strands.length;
    if (s === 0) return "0 0";

    // 1. Allocate Trie (maxNodes = 1 + total length of all genes)
    let totalGeneLen = 0;
    for (let i = 0; i < n; i++) {
        totalGeneLen += genes[i].length;
    }
    const maxNodes = 1 + totalGeneLen;

    const next = new Int32Array(maxNodes * 26); // 0 means unset / root
    const endNode = new Int32Array(n);
    let nodeCount = 1;

    for (let i = 0; i < n; i++) {
        const g = genes[i];
        let u = 0;
        for (let j = 0; j < g.length; j++) {
            const idx = u * 26 + (g.charCodeAt(j) - 97);
            if (next[idx] === 0) {
                next[idx] = nodeCount++;
            }
            u = next[idx];
        }
        endNode[i] = u;
    }

    // 2. Build Aho-Corasick failure links & complete DFA transitions
    const fail = new Int32Array(nodeCount);
    const queue = new Int32Array(nodeCount);
    let qHead = 0;
    let qTail = 0;

    for (let c = 0; c < 26; c++) {
        const child = next[c];
        if (child !== 0) {
            queue[qTail++] = child;
        }
    }

    while (qHead < qTail) {
        const u = queue[qHead++];
        const base = u * 26;
        const fBase = fail[u] * 26;

        for (let c = 0; c < 26; c++) {
            const child = next[base + c];
            if (child !== 0) {
                fail[child] = next[fBase + c];
                queue[qTail++] = child;
            } else {
                next[base + c] = next[fBase + c];
            }
        }
    }

    // 3. Build failure tree adjacency list & iterative Euler Tour [tin, tout]
    const firstChild = new Int32Array(nodeCount).fill(-1);
    const nextSibling = new Int32Array(nodeCount).fill(-1);
    for (let u = 1; u < nodeCount; u++) {
        const p = fail[u];
        nextSibling[u] = firstChild[p];
        firstChild[p] = u;
    }

    const tin = new Int32Array(nodeCount);
    const tout = new Int32Array(nodeCount);
    const iterChild = new Int32Array(firstChild);
    const stack = new Int32Array(nodeCount);
    let top = 0;
    let timer = 0;

    stack[top++] = 0;
    tin[0] = ++timer;

    while (top > 0) {
        const u = stack[top - 1];
        const v = iterChild[u];
        if (v !== -1) {
            iterChild[u] = nextSibling[v];
            tin[v] = ++timer;
            stack[top++] = v;
        } else {
            tout[u] = timer;
            top--;
        }
    }

    // 4. Register offline prefix events for [first, last]
    const eventHead = new Int32Array(n).fill(-1);
    const maxEvents = 2 * s;
    const eventNext = new Int32Array(maxEvents);
    const eventQuery = new Int32Array(maxEvents);
    const eventSign = new Int8Array(maxEvents);
    let eventCount = 0;

    function addEvent(idx, q, sign) {
        const e = eventCount++;
        eventQuery[e] = q;
        eventSign[e] = sign;
        eventNext[e] = eventHead[idx];
        eventHead[idx] = e;
    }

    for (let q = 0; q < s; q++) {
        const first = strands[q][0];
        const last = strands[q][1];
        addEvent(last, q, 1);
        if (first > 0) {
            addEvent(first - 1, q, -1);
        }
    }

    // 5. Fenwick Tree (range add, point query) using BigInt64Array for exact 64-bit sums
    const bit = new BigInt64Array(nodeCount + 2);

    function bitAdd(idx, delta) {
        for (let p = idx; p <= nodeCount; p += p & -p) {
            bit[p] += delta;
        }
    }

    function bitQuery(idx) {
        let sum = 0n;
        for (let p = idx; p > 0; p -= p & -p) {
            sum += bit[p];
        }
        return sum;
    }

    // 6. Sweep gene indices 0 .. n - 1
    const strandHealth = new BigInt64Array(s);

    for (let i = 0; i < n; i++) {
        const h = BigInt(health[i]);
        if (h !== 0n) {
            const u = endNode[i];
            bitAdd(tin[u], h);
            bitAdd(tout[u] + 1, -h);
        }

        for (let e = eventHead[i]; e !== -1; e = eventNext[e]) {
            const q = eventQuery[e];
            const d = strands[q][2];
            let state = 0;
            let total = 0n;

            for (let k = 0; k < d.length; k++) {
                state = next[state * 26 + (d.charCodeAt(k) - 97)];
                total += bitQuery(tin[state]);
            }

            if (eventSign[e] > 0) {
                strandHealth[q] += total;
            } else {
                strandHealth[q] -= total;
            }
        }
    }

    // 7. Find minimum and maximum strand health
    let minHealth = strandHealth[0];
    let maxHealth = strandHealth[0];
    for (let q = 1; q < s; q++) {
        if (strandHealth[q] < minHealth) minHealth = strandHealth[q];
        if (strandHealth[q] > maxHealth) maxHealth = strandHealth[q];
    }

    return `${minHealth} ${maxHealth}`;
}

// Verification tests
console.log(
    determiningDnaHealth(
        ["a", "b", "c", "aa", "d", "b"],
        [1, 2, 3, 4, 5, 6],
        [
            [1, 5, "caaab"],
            [0, 4, "xyz"],
            [2, 4, "bcdybc"]
        ]
    )
); // Expected: "0 19"

// Overlapping & adversarial chain test ("a", "aa", "aaa", "aaaa")
console.log(
    determiningDnaHealth(
        ["a", "aa", "aaa", "aaaa"],
        [1, 2, 3, 4],
        [
            [0, 3, "aaaa"],
            [1, 2, "aaa"]
        ]
    )
); // Expected: "7 20"

module.exports = determiningDnaHealth;
