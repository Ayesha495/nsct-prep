NSCT.course({id:'algo', name:'Analysis of Algorithms', short:'Algo', section:1,
intro:String.raw`Builds on Data Structures. The exam asks you to compare growth rates, solve recurrences, recognise which design technique fits a problem (greedy vs DP vs divide and conquer), run graph and string algorithms by hand, and estimate whether a solution is fast enough.`,
lessons:[
['Asymptotic notation and input analysis', String.raw`
Running time depends on the **size** of the input (n) and its **nature** (sorted? all equal? random?). For the same n:
- **Worst case**: the guarantee, usually what's asked.
- **Best case**: rarely useful on its own (linear search finding the item first).
- **Average case**: the expected time over typical inputs.

## The five notations
| Notation | Meaning | Analogy |
|---|---|---|
| f = **O**(g) | f grows **no faster** than g (upper bound) | ≤ |
| f = **Ω**(g) | f grows **at least** as fast (lower bound) | ≥ |
| f = **Θ**(g) | both, a tight bound | = |
| f = **o**(g) | strictly slower | < |
| f = **ω**(g) | strictly faster | > |

Formally, f(n) = O(g(n)) if there exist c > 0 and n₀ such that f(n) ≤ c·g(n) for all n ≥ n₀.

## Working rules
- Drop constants and lower-order terms: 3n² + 5n + 2 = Θ(n²).
- **Log bases don't matter**: log₂ n = log₁₀ n / log₁₀ 2, a constant factor.
- **Exponent bases do matter**: 2^(n+1) = 2·2^n = O(2^n), but 4^n = 2^(2n) is **not** O(2^n).
- Growth order: 1 < log n < √n < n < n log n < n^1.5 < n² < n³ < 2^n < n! < n^n.

## Feasibility estimates (no calculator)
About 10^8 simple operations ≈ 1 second.
| n | Largest complexity that is OK in ~1 s |
|---|---|
| ≤ 20 | O(2^n), O(n!) only for n ≤ 10 |
| ≤ 500 | O(n³) |
| ≤ 5,000 | O(n²) |
| ≤ 10^6 | O(n log n) |
| 10^8 | O(n) |
For n = 10^5 an O(n²) algorithm needs 10^10 operations ≈ **100 seconds**.
`],
['Recurrence relations', String.raw`
Recursive algorithms are described by recurrences. Three ways to solve them:

## 1. Substitution / unrolling
T(n) = T(n−1) + n → n + (n−1) + ... + 1 = Θ(n²).

## 2. Recursion tree
T(n) = 2T(n/2) + n: each level of the tree does n total work, and there are log₂ n levels → Θ(n log n).

## 3. Master theorem
For **T(n) = a·T(n/b) + f(n)**, compare f(n) with **n^(log_b a)**:
| Case | Condition | Result |
|---|---|---|
| 1 | f(n) grows slower than n^(log_b a) | Θ(n^(log_b a)) |
| 2 | f(n) = Θ(n^(log_b a)) | Θ(n^(log_b a) · log n) |
| 3 | f(n) grows faster (and is regular) | Θ(f(n)) |

| Recurrence | n^(log_b a) | Answer | Example |
|---|---|---|---|
| T(n) = T(n/2) + 1 | n⁰ = 1 | Θ(log n) | binary search |
| T(n) = 2T(n/2) + n | n | Θ(n log n) | merge sort |
| T(n) = 3T(n/3) + n | n | Θ(n log n) | 3-way split |
| T(n) = 4T(n/2) + n | n² | Θ(n²) | naive split multiply |
| T(n) = 8T(n/2) + n² | n³ | Θ(n³) | naive matrix multiply |
| T(n) = 7T(n/2) + n² | n^2.81 | Θ(n^2.81) | Strassen |
| T(n) = 2T(n/2) + n² | n | Θ(n²) | case 3 |
| T(n) = 2T(n−1) + 1 | — | Θ(2^n) | not Master form (n−1, not n/b) |
`],
['Brute force and divide and conquer', String.raw`
## Brute force
Try every candidate. Simple and correct, often too slow: checking all pairs O(n²), all subsets O(2^n), all orderings O(n!). **TSP** by brute force with a fixed start city checks (n−1)! routes. Good as a baseline and for small n.

## Divide and conquer
**Divide** into independent subproblems → **conquer** recursively → **combine**.

### Merge sort
Split in half, sort both halves, **merge**. Merging two sorted lists of lengths p and q takes at most p + q − 1 comparisons. It stops comparing once one list runs out; the rest is copied without comparing. Always Θ(n log n), stable, O(n) extra space.

### Quick sort (Lomuto partition, pivot = last element)
~~~
int partition(int a[], int lo, int hi) {
    int p = a[hi], i = lo - 1;
    for (int j = lo; j < hi; j++)
        if (a[j] <= p) swap(a[++i], a[j]);
    swap(a[i + 1], a[hi]);
    return i + 1;          // the pivot is now in its final position
}
~~~
Trace on «[7, 2, 9, 4, 5]», pivot 5: 2 swaps to the front → «[2, 7, 9, 4, 5]»; 4 swaps in → «[2, 4, 9, 7, 5]»; the pivot swaps into index 2 → «[2, 4, 5, 7, 9]». Elements left of the pivot are ≤ 5 and right are > 5 (here it happens to be fully sorted).
Average Θ(n log n), in place; worst Θ(n²) when partitions are lopsided.

Other D&C examples: binary search, Strassen matrix multiplication, closest pair of points (n log n), Karatsuba multiplication.
`],
['Greedy algorithms', String.raw`
Make the **locally best choice** at each step and never reconsider. Fast and simple, but correct **only** when the problem has the **greedy-choice property** (a locally optimal choice is part of some optimal solution) plus **optimal substructure**. Always ask: "can I find a counter-example?"

## Where greedy works
| Problem | Greedy rule |
|---|---|
| Activity selection (most non-overlapping meetings in one room) | pick the activity that **finishes earliest** |
| Fractional knapsack | take items by highest **value/weight** ratio; split the last one |
| Huffman coding | repeatedly merge the **two least frequent** symbols |
| Minimum spanning tree | Kruskal (cheapest safe edge) or Prim (cheapest edge leaving the tree) |
| Dijkstra | settle the closest unsettled vertex |

## Where greedy fails
- **Coin change** with coins {1, 3, 4} and amount 6: greedy takes 4+1+1 (3 coins), but 3+3 (2 coins) is optimal. (It works for "canonical" systems like 1, 2, 5, 10.)
- **0/1 knapsack** (items can't be split): capacity 50, items A(10 kg, 60), B(20 kg, 100), C(30 kg, 120). Greedy by ratio takes A, B = 160; the optimum is B + C = **220**. The *fractional* version is A + B + ⅔C = **240**.
- Activity selection by "shortest duration" or "earliest start": both have counter-examples.

## Huffman example
Frequencies A=50, B=20, C=20, D=10 (100 characters). Merge D+B=30, then C+30=50, then A+50=100. Code lengths A:1, C:2, B:3, D:3 → 50 + 40 + 60 + 30 = **180 bits**, vs 200 bits for fixed 2-bit codes. Frequent symbols get short codes; it's a prefix code (no code is a prefix of another).
`],
['Dynamic programming', String.raw`
Use DP when a problem has:
1. **Optimal substructure**: the optimal solution is built from optimal solutions to subproblems.
2. **Overlapping subproblems**: the same subproblems recur. That's the difference from divide and conquer, whose subproblems are independent.

Store each subproblem's answer once:
- **Memoization** (top-down): recursion + a cache.
- **Tabulation** (bottom-up): fill a table in dependency order.

Naive Fibonacci is O(2^n); memoized it is **O(n)**.

## Classic DP problems
| Problem | State | Recurrence | Time |
|---|---|---|---|
| 0/1 knapsack | best[i][w] | max(best[i−1][w], v_i + best[i−1][w−w_i]) | O(nW) |
| Longest common subsequence | L[i][j] | match: L[i−1][j−1]+1; else max(L[i−1][j], L[i][j−1]) | O(mn) |
| Edit distance | D[i][j] | min(delete, insert, replace/match) + cost | O(mn) |
| Min coins for amount A | C[a] | 1 + min over coins c of C[a−c] | O(A·k) |
| Matrix-chain order | M[i][j] | min over split k | O(n³) |

Worked answers to know:
- LCS("ABCBDAB", "BDCABA") = **4** (e.g. "BCBA").
- Edit distance("kitten", "sitting") = **3** (k→s, e→i, insert g).
- Min coins with {1, 3, 4} for 6 = **2**.

## Recognising DP in a question
"Count the number of ways", "minimum/maximum cost", "longest/shortest sequence", and choices that interact (taking one item affects the others) usually mean DP. If a greedy counter-example exists, it's DP.
`],
['Graph algorithms', String.raw`
## Single-source shortest paths
| Algorithm | Works when | Time |
|---|---|---|
| BFS | unweighted | O(V + E) |
| **Dijkstra** | weights **≥ 0** | O((V + E) log V) with a heap |
| **Bellman-Ford** | negative weights allowed; **detects negative cycles** | O(V·E) |
| DAG shortest path | graph is a DAG | O(V + E), via topological order |

Dijkstra: set dist[source] = 0 and all others ∞; repeatedly take the unvisited vertex with the smallest dist and **relax** its edges (if dist[u] + w < dist[v], update dist[v]).
Example: S→A 4, S→B 1, B→A 2, A→C 1, B→C 5. Settle S (A=4, B=1) → settle B (A = min(4, 1+2) = 3, C = 6) → settle A (C = min(6, 3+1) = 4) → **dist(C) = 4**.
Dijkstra can give **wrong answers with negative edges**, because it assumes a settled distance never improves.

## All-pairs shortest paths
**Floyd-Warshall**, O(V³): for each intermediate k, «d[i][j] = min(d[i][j], d[i][k] + d[k][j])». Handles negative edges (but not negative cycles). Good for dense graphs and small V (100 cities → 10^6 steps).

## Minimum spanning tree (connected, undirected, weighted)
A tree touching every vertex with minimum total weight (V−1 edges).
- **Kruskal**: sort edges ascending; add an edge if it doesn't form a cycle (check with a **disjoint-set / union-find**). O(E log E). Good for sparse graphs.
- **Prim**: grow one tree from a start vertex, always adding the cheapest edge leaving it. O(E log V) with a heap, or O(V²) with a matrix (good for dense graphs).

Example: edges AB 1, CD 2, AC 3, BC 4, BD 5. Kruskal takes AB, CD, AC (now all connected), skips BC and BD → weight **6**.

**Sparse graphs** (E ≈ V) favour adjacency lists, heaps and Kruskal. Dense graphs (E ≈ V²) favour matrices and O(V²) Prim.
`],
['String matching', String.raw`
Find pattern P (length m) in text T (length n).

## Naive
Try every shift and compare up to m characters: **O(n·m)** worst case (e.g. T = "aaaa...a", P = "aa...ab").

## KMP (Knuth-Morris-Pratt), O(n + m)
Precompute the **prefix (failure) function** π: π[i] = the length of the longest proper prefix of P[0..i] that is also a suffix of it. On a mismatch, shift the pattern using π instead of starting over, so text characters are never re-read.

Pattern «ABABAC»:
| i | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| char | A | B | A | B | A | C |
| π | 0 | 0 | 1 | 2 | 3 | 0 |
(At i = 4, "ABA" is both a prefix and a suffix of "ABABA", so π = 3. At i = 5, no prefix ends in C, so π = 0.)

## Rabin-Karp
Compare **hashes** of the pattern and of each text window; a **rolling hash** updates in O(1) per shift. Equal hashes might be a **collision (spurious hit)**, so the characters must still be compared. Average O(n + m), worst O(n·m). Good for searching many patterns at once (plagiarism detection).

## Finite-automaton matcher
Builds a DFA for P; O(n) matching after O(m·|alphabet|) preprocessing.
`],
['Complexity classes', String.raw`
| Class | Meaning |
|---|---|
| **P** | solvable in polynomial time (sorting, shortest paths, MST) |
| **NP** | a proposed solution can be **verified** in polynomial time |
| **NP-hard** | at least as hard as every NP problem (may not even be in NP) |
| **NP-complete** | in NP **and** NP-hard (SAT, 3-SAT, vertex cover, clique, Hamiltonian cycle, decision TSP, subset sum, 0/1 knapsack decision) |

- P ⊆ NP. Whether P = NP is unknown. NP-complete problems have **no known** polynomial algorithm, but no proof says one can't exist.
- **Reduction direction**: to prove X is NP-hard, reduce a **known NP-complete problem to X** in polynomial time ("if I could solve X quickly, I could solve the known hard problem quickly"). Reducing X to a hard problem proves nothing about X's hardness.
- In practice: for NP-hard problems use approximation algorithms, heuristics, or exact algorithms on small inputs. Pseudo-polynomial DP (knapsack in O(nW)) works when the numbers are small.
- **Undecidable** problems (the Halting problem) can't be solved by any algorithm at all.
`],
['Traps checklist', String.raw`
1. **O vs Θ vs Ω**: O is only an upper bound. Merge sort is O(n²) too (true but loose); it's Θ(n log n).
2. Log bases don't matter; exponent bases do (4^n ≠ O(2^n)).
3. **Master theorem** only fits T(n) = aT(n/b) + f(n). T(n) = 2T(n−1) + 1 is exponential.
4. **Greedy vs DP**: look for a counter-example (coins {1, 3, 4}, 0/1 knapsack). Fractional knapsack → greedy; 0/1 → DP.
5. **Activity selection**: earliest *finish* time, not earliest start or shortest duration.
6. **Dijkstra fails with negative edges**: use Bellman-Ford, which also detects negative cycles.
7. **Kruskal** needs union-find to detect cycles; an MST has V−1 edges.
8. **KMP** π values are proper prefix = suffix lengths; KMP is O(n + m).
9. **Rabin-Karp**: a hash match must be verified.
10. **NP-complete** ≠ "impossible" or "proven exponential". Reduce the known hard problem **to** the new one.
11. Estimate time with 10^8 operations per second.
`]
],
qs:[
['e',"What is the tightest bound for f(n) = 3n² + 5n + 2?",["Θ(n²)","Θ(n)","Θ(n log n)","Ω(n³)"],0,"Drop the constants and lower-order terms; n² dominates, so f is Θ(n²). It's not Ω(n³), because it grows more slowly than n³."],
['h',"Which statement is FALSE?",["2^(2n) = O(2^n)","2^(n+1) = O(2^n)","n² = O(n³)","log₂ n = O(log₁₀ n)"],0,"2^(n+1) = 2·2^n, a constant factor, so it's O(2^n). But 2^(2n) = 4^n, and 4^n/2^n = 2^n is unbounded, so it's not O(2^n). Log bases differ only by a constant factor. n² ≤ n³."],
['m',"Solve T(n) = 4T(n/2) + n.",["Θ(n²)","Θ(n log n)","Θ(n)","Θ(n² log n)"],0,"a = 4, b = 2 → n^(log₂4) = n². f(n) = n grows more slowly, so Master case 1 gives Θ(n²). Θ(n log n) comes from treating it like merge sort (a = 2)."],
['m',"Solve T(n) = 8T(n/2) + n².",["Θ(n³)","Θ(n² log n)","Θ(n²)","Θ(n log n)"],0,"n^(log₂8) = n³, which dominates f(n) = n², so Master case 1 gives Θ(n³). This is naive divide-and-conquer matrix multiplication."],
['m',"Solve T(n) = 3T(n/3) + n.",["Θ(n log n)","Θ(n)","Θ(n²)","Θ(n^1.5)"],0,"n^(log₃3) = n¹ = n, equal to f(n): Master case 2 gives Θ(n log n). The number of branches doesn't matter if the work per level stays n."],
['m',"A greedy algorithm always takes the largest coin that fits. With coins {1, 3, 4} and amount 6, what happens?",["Greedy uses 3 coins; the optimum is 2","Greedy uses 2 coins and is optimal here","Greedy uses 3 coins, as does the optimum","Greedy uses 4 coins; the optimum is 2"],0,"Greedy: 4, then 1, then 1 = 3 coins. Optimal: 3 + 3 = 2 coins. This is the standard counter-example showing that coin change needs DP for arbitrary coin systems."],
['m',"Knapsack capacity 50 kg. Items (weight, value): A (10, 60), B (20, 100), C (30, 120). Items **may be split**. What is the maximum value?",["240","220","280","160"],0,"Fractional knapsack is solved greedily by value/weight: A (6), B (5), C (4). Take all of A (60) and B (100), then 20 of C's 30 kg → 80. Total 240. 220 is the answer when splitting isn't allowed."],
['h',"Same capacity (50 kg) and items A (10, 60), B (20, 100), C (30, 120), but items **cannot be split**. What is the best value, and does greedy-by-ratio find it?",["220; greedy by ratio gets only 160","240; greedy by ratio finds it","220; greedy by ratio also finds it","160; greedy by ratio is optimal"],0,"0/1 options: A+B = 160 (30 kg), A+C = 180, B+C = 220 (exactly 50 kg). Greedy by ratio takes A then B, and C no longer fits → 160. 0/1 knapsack needs DP."],
['m',"Which pair of properties signals that dynamic programming is the right technique?",["Optimal substructure and overlapping subproblems","Greedy-choice property and optimal substructure","Independent subproblems and a combine step","Sorted input and a monotone objective"],0,"DP needs optimal substructure **and** subproblems that repeat, so caching pays off. The greedy-choice property describes greedy algorithms; independent subproblems describe divide and conquer."],
['e',"What is the time complexity of computing the n-th Fibonacci number recursively **with memoization**?",["O(n)","O(2^n)","O(n²)","O(log n)"],0,"Each value fib(0..n) is computed once and then read from the cache, so the work is O(n). Without memoization it's exponential."],
['h',"What is the length of the longest common subsequence of «ABCBDAB» and «BDCABA»?",["4","3","5","6"],0,"One LCS is «BCBA» (others: «BDAB», «BCAB»). No length-5 common subsequence exists, which the DP table confirms: L[7][6] = 4."],
['m',"What is the edit distance (insert, delete, replace, each costing 1) between «kitten» and «sitting»?",["3","2","4","5"],0,"Replace k→s, replace e→i, insert g at the end: 3 operations. It can't be done in 2: the strings differ in length by 1 and in two other positions."],
['m',"Edges: S→A 4, S→B 1, B→A 2, A→C 1, B→C 5. What shortest distance from S to C does Dijkstra compute?",["4","5","6","3"],0,"Settle S: A=4, B=1. Settle B: A = min(4, 1+2) = 3, C = 6. Settle A: C = min(6, 3+1) = 4. Path S→B→A→C. '5' takes S→A→C without noticing that A improves via B."],
['m',"A forex app models exchange rates as a graph where edge weights can be negative, and must detect arbitrage loops (negative cycles). Which algorithm fits?",["Bellman-Ford","Dijkstra","Prim","Breadth-first search"],0,"Bellman-Ford handles negative weights and detects negative cycles with one extra relaxation pass. Dijkstra can give wrong results with negative edges. Prim finds spanning trees, not paths. BFS ignores weights."],
['m',"Undirected edges: AB 1, CD 2, AC 3, BC 4, BD 5. What is the minimum spanning tree's total weight?",["6","7","8","10"],0,"Kruskal: take AB (1), CD (2), AC (3). All 4 vertices are now connected with 3 edges (V−1), so BC and BD would form cycles. Total 6."],
['m',"In Kruskal's algorithm, what structure efficiently decides whether a new edge would create a cycle?",["A disjoint-set (union-find) forest","A stack of visited vertices","A max-heap of vertex degrees","A full adjacency matrix"],0,"An edge (u, v) makes a cycle exactly when u and v are already in the same component. Union-find answers that in near-constant time and merges components when the edge is added."],
['m',"You need shortest distances between **every pair** of 100 cities in a dense road graph. Some edges are negative, but there are no negative cycles. What is the best choice?",["Floyd-Warshall","Dijkstra, run once from city 1","BFS, run from each city","Kruskal's algorithm"],0,"Floyd-Warshall is all-pairs in O(V³) = 10^6 steps and allows negative edges. One Dijkstra run gives single-source distances only, and doesn't handle negative edges. BFS ignores weights. Kruskal builds an MST, not shortest paths."],
['h',"What is the KMP prefix (failure) function of the pattern «ABABAC»?",["0 0 1 2 3 0","0 0 1 2 0 0","0 1 0 1 2 0","0 0 1 2 3 1"],0,"π[i] is the longest proper prefix that is also a suffix of P[0..i]: A→0, AB→0, ABA→1 (A), ABAB→2 (AB), ABABA→3 (ABA), ABABAC→0 (nothing ends in C). The last option wrongly gives C a match."],
['e',"Text length n, pattern length m. What is KMP's worst-case running time?",["O(n + m)","O(n · m)","O(n log m)","O(m²)"],0,"KMP builds π in O(m) and scans the text without ever moving backwards in it: O(n + m). O(n·m) is the naive matcher's worst case."],
['m',"Rabin-Karp finds that the hash of the text window at position 17 equals the pattern's hash. What should it do next?",["Compare the characters to rule out a collision","Report a match, since equal hashes mean equal text","Recompute the hash using a larger prime","Jump ahead m positions as KMP does"],0,"Different strings can share a hash (a **spurious hit**), so a character-by-character check confirms the match. Rabin-Karp has no KMP-style skip table."],
['m',"A problem is proven NP-complete. Which statement is correct?",["It is in NP, and every NP problem reduces to it","No algorithm will ever be able to solve it","It is proven to require exponential time","A greedy method solves it in polynomial time"],0,"NP-complete = in NP and NP-hard. It's solvable (e.g. by brute force); the open question is whether a polynomial-time algorithm exists. No exponential lower bound has been proven (that would settle P ≠ NP)."],
['h',"To prove that a new problem X is NP-hard, you show a polynomial-time reduction from:",["a known NP-complete problem to X","X to a known NP-complete problem","X to some problem known to be in P","some problem in P to X"],0,"If any instance of a known hard problem can be converted into an instance of X, then a fast X-solver would solve the hard problem too, so X is at least as hard. Reducing X *to* a hard problem only shows X is no harder than it, which proves nothing about X's hardness."],
['m',"A brute-force TSP solver fixes the start city and tries every order of the remaining cities. How many routes does it check for n cities?",["(n − 1)!","n²","2^n","n log n"],0,"With the start fixed, the other n−1 cities can be arranged in (n−1)! ways ((n−1)!/2 if reverse routes are counted once). For 15 cities that's about 87 billion."],
['m',"n = 100,000 records, and an O(n²) algorithm runs about 10^8 simple operations per second. Roughly how long does it take?",["About 100 seconds","About 1 second","About 0.001 seconds","About 3 hours"],0,"n² = 10^10 operations ÷ 10^8 per second = 100 s. An O(n log n) algorithm would need about 1.7×10^6 operations: a few milliseconds."],
['m',"Which list is in ascending order of growth rate?",["log n, √n, n log n, n^1.5, 2^n","log n, n log n, √n, n^1.5, 2^n","√n, log n, n log n, 2^n, n^1.5","log n, √n, n^1.5, n log n, 2^n"],0,"log n < n^0.5 < n·log n < n^1.5 < 2^n. Any positive power of n (here n^0.5 more than log n) eventually beats any power of log n, which settles the trickiest swaps."],
['h',"Lomuto partition with the last element as pivot is applied once to «[7, 2, 9, 4, 5]». What is the array afterwards?",["2 4 5 7 9","2 4 5 9 7","4 2 5 7 9","2 7 4 5 9"],0,"Pivot 5, i = −1. j=0 (7) skip; j=1 (2 ≤ 5): i=0, swap → [2,7,9,4,5]; j=2 (9) skip; j=3 (4 ≤ 5): i=1, swap a[1] and a[3] → [2,4,9,7,5]. Finally swap a[2] with the pivot → [2,4,5,7,9]. The right side is fully sorted here only by coincidence."],
['h',"Merge sort merges the sorted lists [1, 4, 9] and [2, 3, 10, 12]. How many element comparisons does this merge make?",["5","6","7","12"],0,"1v2 → 1; 4v2 → 2; 4v3 → 3; 4v10 → 4; 9v10 → 9. The left list is now empty, so 10 and 12 are copied without comparing: 5 comparisons. 6 = p + q − 1 is only the worst-case bound."],
['e',"Which greedy rule always selects the maximum number of non-overlapping activities for one room?",["Choose the activity that finishes earliest","Choose the activity that starts earliest","Choose the activity with shortest duration","Choose the activity with fewest conflicts"],0,"Earliest finish leaves the most room for later activities, and it's provably optimal. Earliest start fails (a long early meeting blocks everything); shortest duration fails when a short meeting overlaps two compatible ones."],
['m',"Activities (start, finish): (1,4), (3,5), (0,6), (5,7), (3,9), (5,9), (6,10), (8,11), (8,12), (2,14), (12,16). How many does the earliest-finish greedy rule select?",["4","3","5","6"],0,"Sorted by finish: take (1,4); next compatible (start ≥ 4) is (5,7); then (8,11); then (12,16). Four activities."],
['h',"Huffman coding is applied to 100 characters with frequencies A=50, B=20, C=20, D=10. How many bits does the encoded text take?",["180","200","170","190"],0,"Merge D(10)+B(20)=30, then C(20)+30=50, then A(50)+50. Code lengths: A 1, C 2, B 3, D 3 → 50 + 40 + 60 + 30 = 180 bits. 200 is fixed 2-bit encoding."],
['m',"When is a divide-and-conquer solution likely to be much slower than dynamic programming on the same recursive formulation?",["When the subproblems overlap heavily","When subproblems are split evenly in half","When the combine step takes linear time","When the base case handles inputs of size 1"],0,"If the same subproblems are recomputed (as in naive Fibonacci), plain recursion repeats exponential work that DP would cache. Even splits and linear combine steps are exactly the situations where divide and conquer works well."]
]});
