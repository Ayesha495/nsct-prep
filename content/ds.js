NSCT.course({id:'ds', name:'Data Structures', short:'DS', section:1,
intro:String.raw`The heart of "DSA". Expect to trace operations (push/pop, insertions, traversals, probing), pick the right structure for a scenario, and state complexities. Draw every structure on paper in the exam. Questions here are impossible to do reliably in your head.`,
lessons:[
['Abstract data types and Big-O', String.raw`
An **Abstract Data Type (ADT)** says *what* operations exist (e.g. Stack: push, pop, top, isEmpty), not *how* they're stored. A **data structure** is a concrete implementation (a stack built on an array or a linked list).

## Big-O: how cost grows with input size n
Count the basic operations as a function of n, keep the fastest-growing term, and drop constants.
| Big-O | Name | Example | n = 1,000,000 |
|---|---|---|---|
| O(1) | constant | array index, hash lookup | 1 |
| O(log n) | logarithmic | binary search | ~20 |
| O(n) | linear | scan a list | 10^6 |
| O(n log n) | linearithmic | merge sort | ~2×10^7 |
| O(n²) | quadratic | nested loop over pairs | 10^12 (too slow) |
| O(2^n) | exponential | all subsets | impossible |

Rules of thumb:
- Sequential blocks **add**: O(n) + O(n²) = O(n²).
- Nested loops **multiply**: an outer n loop × an inner log n loop = O(n log n).
- A loop that doubles or halves its variable runs log₂ n times.
- About 10^8 simple operations take roughly 1 second. Use this for "will it finish in time?" questions.
- log₂ 1,000 ≈ 10, log₂ 1,000,000 ≈ 20, log₂ 10^9 ≈ 30.

**Space complexity** counts extra memory the same way (recursion depth counts too).
`],
['Arrays and linked lists', String.raw`
| Operation | Array (contiguous) | Singly linked list (head only) |
|---|---|---|
| Access k-th element | **O(1)** | O(n) |
| Insert/delete at front | O(n) (shift) | **O(1)** |
| Insert at end | O(1) amortised (dynamic array) | O(n), or O(1) with a tail pointer |
| Delete last element | O(1) | O(n): you need the second-to-last node |
| Search unsorted | O(n) | O(n) |
| Memory | compact, cache-friendly | extra pointer per node |

## Node and basic operations
~~~
struct Node { int data; Node *next; };
void pushFront(Node *&head, int v) { head = new Node{v, head}; }
void removeFirst(Node *&head) {
    if (!head) return;
    Node *old = head;
    head = head->next;     // move head FIRST
    delete old;            // then free the old node
}
~~~
Reversing the order of the last two lines («delete head; head = head->next;») reads freed memory: a classic planted bug.

## Variants
- **Doubly linked**: each node has «prev» and «next». O(1) delete *when you have the node*, more memory.
- **Circular**: the last node points back to the first (round-robin scheduling, playlists).
- **Sorted linked list**: insert by walking to the right position (O(n)); no binary search possible because there is no random access.
- Sentinel/dummy head nodes remove special cases for an empty list.
`],
['Stacks', String.raw`
**LIFO**: last in, first out. Operations «push», «pop», «top/peek», «isEmpty», all **O(1)**.
- Array implementation: «top» index; overflow when full (or grow).
- Linked implementation: push/pop at the head.

## Applications you must be able to trace
1. **Function calls** (the call stack), **undo**, browser back button.
2. **Balanced brackets**: push openers; on a closer, the top must be the matching opener. «{[()]}» is valid; «([)]» is invalid because «)» meets «[».
3. **Postfix (Reverse Polish) evaluation**: scan left to right; push numbers; on an operator, pop **two** values (the second popped is the *left* operand), apply, push the result.
   «6 2 3 + * 4 -» → push 6, 2, 3 → «+» gives 5 → «*» gives 30 → push 4 → «-» gives **26**.
4. **Infix → postfix** (shunting-yard): operands go straight to output; operators wait on a stack and are popped while the top has **higher or equal precedence** (for left-associative operators). «(» is pushed; «)» pops until «(».
   «A + B * C - D» → «A B C * + D -».

Order of output when pushes and pops interleave: push A, push B, pop (B), push C, pop (C), pop (A) → **B C A**.
`],
['Queues, deques and priority queues', String.raw`
**Queue = FIFO**: «enqueue» at the rear, «dequeue» from the front. Both O(1) with a linked list (head and tail pointers) or a **circular array**.

## Circular queue in an array of size N
- Indices wrap: «rear = (rear + 1) % N».
- With the common "keep one slot empty" convention: **empty** when «front == rear», **full** when «(rear + 1) % N == front». Count = «(rear − front + N) % N».
- A plain (non-circular) array queue wastes the slots in front of «front». That's why circular queues exist.

## Deque
Double-ended queue: insert/delete at **both** ends in O(1). Works as both a stack and a queue (sliding-window problems).

## Priority queue
Always removes the **highest-priority** element (not the oldest).
| Implementation | Insert | Remove max |
|---|---|---|
| Unsorted array/list | O(1) | O(n) |
| Sorted array/list | O(n) | O(1) |
| **Binary heap** | **O(log n)** | **O(log n)** |

Use cases: ER triage, CPU scheduling by priority, Dijkstra's algorithm, top-k problems. Ordinary queue: printer jobs, request buffers, BFS.
`],
['Recursion and divide and conquer', String.raw`
A recursive function solves a problem by solving smaller copies of it.
1. **Base case**: stop, without recursing.
2. **Recursive case**: shrink the problem *towards* the base case.

~~~
int fact(int n) { return n <= 1 ? 1 : n * fact(n - 1); }   // O(n) time, O(n) stack
int fib(int n)  { return n < 2 ? n : fib(n-1) + fib(n-2); } // O(2^n) time: recomputes
~~~
## Analysing recursion with recurrences
| Code shape | Recurrence | Result |
|---|---|---|
| one call on n−1, O(1) work | T(n) = T(n−1) + 1 | O(n) |
| two calls on n−1 | T(n) = 2T(n−1) + 1 | **O(2^n)** |
| one call on n/2 (binary search) | T(n) = T(n/2) + 1 | O(log n) |
| two calls on n/2 + linear merge (merge sort) | T(n) = 2T(n/2) + n | O(n log n) |

## Divide and conquer
**Divide** into subproblems → **conquer** them recursively → **combine** the results. Examples: merge sort, quick sort, binary search.

Every recursive call uses a stack frame: recursion depth = extra space. Very deep recursion → **stack overflow**. Tail recursion and iteration avoid it.
`],
['Sorting algorithms', String.raw`
| Algorithm | Best | Average | Worst | Extra space | Stable? | Idea |
|---|---|---|---|---|---|---|
| Selection | n² | n² | n² | O(1) | No | find the min of the rest, swap it into place |
| Bubble (early-exit flag) | n | n² | n² | O(1) | Yes | swap adjacent pairs; the largest bubbles to the end |
| Insertion | **n** | n² | n² | O(1) | Yes | insert each item into the sorted prefix |
| Shell | ~n log n | depends on gaps | n² (simple gaps) | O(1) | No | insertion sort on far-apart gaps, shrinking |
| Merge | n log n | n log n | n log n | **O(n)** | **Yes** | split in half, sort, merge |
| Quick | n log n | n log n | **n²** | O(log n) stack | No | partition around a pivot |
| Heap | n log n | n log n | n log n | O(1) | No | build a heap, extract the max repeatedly |
| Radix (LSD) | d(n+k) | d(n+k) | d(n+k) | O(n+k) | Yes | sort by each digit using a stable counting sort; **no comparisons** |
| Bucket | n+k | n+k | n² | O(n+k) | Yes* | spread into buckets, sort each |

## Tracing passes (common question)
Array «[29, 10, 14, 37, 13]», ascending:
- **Selection**, after 2 passes: «[10, 13, 14, 37, 29]» (smallest two are fixed at the front).
- **Bubble**, after 2 passes: «[10, 14, 13, 29, 37]» (largest two are fixed at the end).
- **Insertion**, after 2 passes: «[10, 14, 29, 37, 13]» (the first three are sorted among themselves).

## Key facts that get tested
- **Stable** = equal keys keep their original relative order. Needed when sorting by a second key (sort by marks, keep alphabetical ties) → merge sort or insertion sort.
- **Insertion sort** is excellent on small or nearly sorted data (close to O(n)).
- **Quick sort's worst case** happens when the pivot is always the min or max, e.g. always picking the first or last element of already sorted data. Fixes: random pivot, median-of-three.
- Comparison sorts can't beat **O(n log n)** in the worst case. Radix/counting sort beat it by not comparing (they need bounded integer-like keys).
`],
['Searching, hashing and indexing', String.raw`
## Linear vs binary search
- Linear: any array, O(n).
- **Binary search**: **sorted** array only. Look at the middle; discard half each step. O(log n): 1,000,000 items need at most ~20 comparisons.
~~~
int lo = 0, hi = n - 1;
while (lo <= hi) {                 // <= matters: a range of one element must still be checked
    int mid = lo + (hi - lo) / 2;  // avoids int overflow of (lo + hi)
    if (a[mid] == x) return mid;
    if (a[mid] < x) lo = mid + 1; else hi = mid - 1;
}
return -1;
~~~
Typical planted bugs: «lo < hi» with «hi = n - 1» (misses the last remaining element), «lo = mid» (infinite loop), «(lo + hi) / 2» overflow on huge arrays.

## Hashing
A **hash function** maps a key to a table index, e.g. «h(k) = k % m» (m is usually prime). Good hashing → **O(1) average** insert/search/delete. A **collision** is two keys mapping to the same index.
| Collision strategy | How | Notes |
|---|---|---|
| **Chaining** | each slot holds a linked list | load factor α = n/m can exceed 1; average chain length = α |
| **Linear probing** | try h, h+1, h+2, ... | simple, but causes **primary clustering** |
| Quadratic probing | try h+1², h+2², ... | reduces clustering |
| Double hashing | step = a second hash h₂(k) | best spread |

Example, m = 7, h(k) = k % 7, linear probing, insert 10, 17, 24, 3: 10→3; 17→3 is taken→4; 24→3,4 taken→5; 3→3,4,5 taken→**6**.

**Deleting in open addressing**: you can't simply mark a slot EMPTY, because searches stop at empty slots and would miss keys that probed past it. Use a **tombstone** ("deleted") marker.

Keep the load factor low (≲0.7 for open addressing) and **rehash** into a bigger table when it grows.

## Indexing
An **index** is an auxiliary structure (often a B-tree or hash) mapping key → record location, so you avoid scanning the whole file. Covered more in Database Systems.
`],
['Trees and binary search trees', String.raw`
Terms: **root**, parent, child, **leaf** (no children), **height** (longest root-to-leaf path), depth, subtree. A **binary tree** has at most 2 children per node. A tree with n nodes has n−1 edges. A perfect binary tree of height h has 2^(h+1) − 1 nodes.

## Traversals (memorise with "where is the root?")
| Traversal | Order | Use |
|---|---|---|
| Preorder | **Root**, Left, Right | copy a tree, prefix expressions |
| Inorder | Left, **Root**, Right | **BST → sorted order** |
| Postorder | Left, Right, **Root** | delete a tree, evaluate expression trees |
| Level order | level by level (uses a **queue**) | shortest-level problems |

## Binary Search Tree (BST)
For every node: all keys in the **left subtree are smaller**, all in the **right are larger**.
Insert 50, 30, 70, 20, 40, 60, 80:
~~~
        50
       /  \
     30    70
    / \    / \
   20 40  60 80
~~~
Preorder 50 30 20 40 70 60 80 · Inorder 20 30 40 50 60 70 80 · Postorder 20 40 30 60 80 70 50.

- Search/insert/delete cost **O(h)**: O(log n) when balanced, **O(n) when degenerate**. Inserting already-sorted keys makes a "linked list" tree.
- **Delete** has 3 cases: a leaf (just remove it); one child (link the child to the parent); **two children** (replace the key with its **inorder successor**, the smallest key in the right subtree, or with the inorder predecessor, then delete that node).
`],
['Balanced trees, M-way trees and heaps', String.raw`
## AVL trees
A BST where every node's **balance factor** (height(left) − height(right)) is −1, 0 or +1. After an insert, fix any imbalance with rotations:
| Case | Fix |
|---|---|
| LL (inserted in the left child's left) | single **right** rotation |
| RR | single **left** rotation |
| LR | left rotate the child, then right rotate the node |
| RL | right rotate the child, then left rotate the node |
Inserting 10, 20, 30 → RR case at 10 → left rotation → **20 becomes the root**. Height stays O(log n), so search is guaranteed O(log n). (Red-black trees are a looser balanced BST used by C++ «map» and Java «TreeMap».)

## M-way trees and B-trees
An M-way search tree node holds up to M−1 keys and M children. A **B-tree** is a balanced M-way tree: all leaves at the same depth, nodes at least half full. With a **high fan-out** (hundreds of children per node), a tree over millions of keys is only 3–4 levels deep, so a lookup needs only **3–4 disk reads**. That's why databases and file systems index with B-trees/B+-trees.

## Binary heap
A **complete** binary tree (filled level by level, left to right) with the heap property: **max-heap** parent ≥ children (min-heap: ≤). Stored in an array with no pointers:
- 0-based: children of i are **2i+1** and **2i+2**; parent is **(i−1)/2**.
- 1-based: children 2i and 2i+1; parent i/2.

**Insert**: put it at the end, then **sift up** (swap with the parent while bigger). Max-heap «[90, 70, 80, 30, 60, 50]» insert 85 → index 6, parent index 2 (80) → swap → «[90, 70, 85, 30, 60, 50, 80]»; parent of 2 is 90 → stop.
**Extract max**: take the root, move the last element to the root, **sift down** (swap with the larger child).
Both O(log n). **Build-heap** from an array is O(n). The max is always at index 0; the heap is *not* sorted.
`],
['Graphs', String.raw`
A graph G = (V, E): vertices and edges. Directed or undirected; weighted or not; cyclic or acyclic. A **DAG** is a directed acyclic graph.

## Representation
| | Adjacency matrix | Adjacency list |
|---|---|---|
| Space | **O(V²)** | **O(V + E)** |
| Is there an edge u→v? | O(1) | O(degree of u) |
| List neighbours | O(V) | O(degree) |
| Best for | dense graphs, small V | **sparse graphs** (most real networks) |

A road network with 1,000,000 junctions and 3,000,000 roads needs 10^12 cells as a matrix, but only ~4×10^6 entries as lists.

## BFS and DFS
| | BFS | DFS |
|---|---|---|
| Structure | **queue** | **stack** (or recursion) |
| Explores | level by level | as deep as possible, then backtracks |
| Finds | **shortest path in unweighted graphs** | cycles, connected components, topological order |
| Time | O(V + E) | O(V + E) |

Graph A→B, A→C, B→D, C→D, C→E, D→F, E→F, neighbours taken alphabetically, starting at A:
- BFS: **A B C D E F**
- DFS (recursive): **A B D F C E**. From D it goes to F, backtracks to A, then visits C, then E (F was already visited).

## Topological order
For a **DAG**, a linear order where every edge u→v has u before v (prerequisites before courses). There can be several valid orders. Kahn's algorithm: repeatedly output a vertex with in-degree 0. A cycle means no topological order exists.

## Shortest paths (details in Algorithms)
Unweighted → BFS. Non-negative weights → **Dijkstra**. Negative weights → Bellman-Ford. All pairs → Floyd-Warshall.
`],
['Memory management and garbage collection', String.raw`
Programs get heap memory from an allocator (free lists, first-fit/best-fit). Freeing it is either manual (C/C++ «delete») or automatic (**garbage collection**, GC).

| GC technique | Idea | Weakness |
|---|---|---|
| **Reference counting** | each object counts references; free it at 0 | **can't free cycles** (A↔B both stay at 1); counter overhead |
| **Mark and sweep** | mark everything reachable from the roots (stack, globals), sweep the rest | pauses; leaves the heap fragmented |
| Copying (stop-and-copy) | copy live objects to a fresh half of the heap | uses twice the space |
| Generational | most objects die young; collect the young generation often | more complex |

Python uses reference counting **plus** a cycle detector. Java uses tracing (generational) collectors. GC prevents dangling pointers and double frees, but **not every leak**: an object still referenced from a global list or cache is "reachable" and is never collected.
`],
['Traps checklist', String.raw`
1. **Stack vs queue order**: write the contents after every operation.
2. **Postfix**: the *second* value popped is the *left* operand (matters for «-» and «/»).
3. **Binary search**: only on **sorted** data; check «<=» and «mid ± 1».
4. **BST worst case** is O(n) (sorted input); balanced trees guarantee O(log n).
5. **Traversal names**: pre/in/post = position of the **root**.
6. **Heap ≠ sorted**: only the root is guaranteed. Children index 2i+1, 2i+2 (0-based).
7. **Linear probing**: keep probing past *every* occupied slot; deletions need tombstones.
8. **BFS = queue, shortest path when unweighted**; DFS = stack.
9. **Quick sort worst case** n² on sorted input with a first/last-element pivot; merge sort is always n log n but uses O(n) extra space.
10. **Stable** sorts: merge, insertion, bubble, radix. **Unstable**: quick, heap, selection, shell.
11. **Matrix vs list**: V² vs V + E.
12. **Reference counting** can't collect cycles.
`]
],
qs:[
['e',"Starting with an empty stack: push(A), push(B), pop(), push(C), pop(), pop(). In what order are elements popped?",["B C A","A B C","B A C","C B A"],0,"After push A, B the top is B → pop B. Push C → pop C. Only A is left → pop A. Sequence: B, C, A."],
['e',"An empty queue receives: enqueue(10), enqueue(20), enqueue(30), dequeue(), enqueue(40), dequeue(). Which value is now at the front?",["30","20","40","10"],0,"FIFO: the first dequeue removes 10 → [20, 30]; enqueue 40 → [20, 30, 40]; the second dequeue removes 20 → [30, 40]. The front is 30."],
['m',"Evaluate the postfix expression «6 2 3 + * 4 -».",["26","11","20","30"],0,"Push 6, 2, 3. «+» pops 3 and 2 → 5. «*» pops 5 and 6 → 30. Push 4. «-» pops 4 and 30 → 30 − 4 = 26. The answer 11 comes from reading it left to right as infix (6*2+3−4)."],
['m',"What is the postfix form of «A + B * C - D»?",["A B C * + D -","A B + C * D -","A B C + * D -","A B C * D - +"],0,"«*» binds tighter, so B*C becomes «B C *». Then A + (that) gives «A B C * +», and finally «− D» (left-associative) gives «A B C * + D -». The last option wrongly computes C − D before the addition."],
['e',"A sorted array has 1,000,000 elements. In the worst case, about how many comparisons does binary search need?",["About 20","About 1,000","About 500,000","About 10"],0,"Each comparison halves the range: log₂(1,000,000) ≈ 20 (2^20 ≈ 1.05 million). 500,000 is the *average* for linear search."],
['h',"An AI tool generated this binary search. For «a = {2, 4, 6}», «n = 3» and «x = 6», what does it return?",["-1","2","1","It never terminates"],0,"lo=0, hi=2 → mid=1, a[1]=4 < 6 → lo=2. Now «lo < hi» is 2 < 2, false, so the loop exits without ever checking index 2 → returns −1. The condition should be «lo <= hi».",String.raw`
int search(int a[], int n, int x) {
    int lo = 0, hi = n - 1;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (a[mid] == x) return mid;
        if (a[mid] < x) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}`],
['e',"In a singly linked list with only a head pointer, which operation is O(1)?",["Inserting at the front","Inserting at the end","Deleting the last node","Reading the k-th node"],0,"Inserting at the front only re-links the head. Reaching the end, finding the node before the last, or the k-th node all need a walk from the head: O(n)."],
['m',"What is wrong with this function?",["It reads head->next after head was freed","It leaks the old first node every time","It fails only when the list has two nodes","head should be passed by value instead"],0,"«delete head» frees the node, then «head->next» reads from freed memory (**use-after-free**, undefined behaviour). Save the old pointer, advance head, then delete. The reference parameter is correct: it's needed to update the caller's head.",String.raw`
void removeFirst(Node *&head) {
    delete head;
    head = head->next;
}`],
['h',"A circular queue uses an array of size 5 and leaves one slot empty to tell full from empty. Currently front = 4 and rear = 3. What is the state of the queue?",["Full: (rear + 1) % 5 equals front","Empty, because rear is behind front","It holds exactly 1 element","Invalid: rear can never be below front"],0,"Indices wrap in a circular queue, so rear < front is normal. Count = (rear − front + N) % N = (3 − 4 + 5) % 5 = 4 = N − 1, the maximum under this convention. That matches «(rear + 1) % N == front», the full condition."],
['m',"The keys 50, 30, 70, 20, 40, 60, 80 are inserted, in that order, into an empty BST. What is the postorder traversal?",["20 40 30 60 80 70 50","20 30 40 50 60 70 80","50 30 20 40 70 60 80","20 40 60 80 30 70 50"],0,"The tree has root 50, left subtree 30 (20, 40) and right subtree 70 (60, 80). Postorder = left, right, root at every node: 20 40 30, then 60 80 70, then 50. The other options are inorder, preorder, and a level-wise mix."],
['e',"Which traversal of a binary search tree lists the keys in ascending order?",["Inorder","Preorder","Postorder","Level order"],0,"Inorder visits left subtree, then node, then right subtree. In a BST that's smaller keys, the key, then larger keys: sorted order."],
['h',"The keys 15, 10, 20, 8, 12, 25, 11 are inserted into an empty BST. Then 10 is deleted, using the inorder successor. Which key takes 10's place?",["11","12","8","15"],0,"10 has two children (8 and 12, and 12 has left child 11). The inorder successor is the **smallest key in the right subtree**: go to 12, then as far left as possible → 11. 12 is the trap of taking the right child without going left."],
['m',"A BST receives roll numbers in ascending order, 1 to 10,000, with no balancing. About how many comparisons does searching for 10,000 take?",["About 10,000","About 14","About 100","Exactly 1"],0,"Sorted inserts make every new key a right child, so the tree degenerates into a chain of height ~10,000 and search is O(n). A balanced tree would need about log₂ 10,000 ≈ 14."],
['h',"The max-heap stored as «[90, 70, 80, 30, 60, 50]» (0-based) has 85 inserted. What is the array afterwards?",["90 70 85 30 60 50 80","90 70 80 30 60 50 85","90 85 80 70 60 50 30","90 85 80 30 60 50 70"],0,"85 goes to index 6. Its parent is (6−1)/2 = 2 (value 80). 85 > 80, so swap → index 2. The parent of 2 is index 0 (90), and 85 < 90, so stop. The second option forgets to sift up; the third uses the wrong parent index."],
['e',"In a heap stored in a 0-indexed array, what are the indices of the children of the node at index 4?",["9 and 10","8 and 9","5 and 6","10 and 11"],0,"0-based: children are 2i+1 = 9 and 2i+2 = 10. '8 and 9' is the 1-based formula (2i, 2i+1) applied by mistake."],
['m',"A hash table has 7 slots, uses h(k) = k mod 7 and linear probing. Keys 10, 17, 24, 3 are inserted in that order. At which index does 3 end up?",["6","3","5","0"],0,"10 → 3. 17 → 3 (taken) → 4. 24 → 3, 4 taken → 5. 3 → 3, 4, 5 all taken → 6. This is primary clustering in action."],
['e',"A hash table with chaining stores 1,000 keys in 250 buckets with a good hash function. What is the average chain length?",["4","250","1","0.25"],0,"The load factor α = n/m = 1,000/250 = 4, which is the average number of keys per chain. With chaining, α can exceed 1."],
['h',"In a linear-probing hash table, a developer deletes a key by setting its slot back to EMPTY. What breaks?",["Searches can stop early and miss other keys","Inserts start spilling into a second table","The hash function must be recomputed","Nothing; probing skips empty slots anyway"],0,"A search stops at the first EMPTY slot. Keys that collided and were placed *after* the deleted one become unreachable. Open addressing needs a 'deleted' tombstone that searches skip over but inserts can reuse."],
['e',"Which data structure does breadth-first search (BFS) use to decide which vertex to visit next?",["A queue","A stack","A binary search tree","A hash table"],0,"BFS processes vertices in the order they were discovered (FIFO), which is what gives level-by-level order. DFS uses a stack, either explicitly or through recursion."],
['m',"Directed graph: A→B, A→C, B→D, C→D, C→E, D→F, E→F. Starting at A and taking neighbours alphabetically, what is the recursive DFS visiting order?",["A B D F C E","A B C D E F","A C E F D B","A B D C E F"],0,"A → B → D → F (dead end). Backtrack to A, whose next neighbour is C → D is already visited → E → F is already visited. Order: A B D F C E. 'A B C D E F' is the BFS order."],
['m',"A city road network has 1,000,000 junctions and about 3,000,000 roads. Which graph representation should a routing service use?",["Adjacency list; a matrix needs 10^12 cells","Adjacency matrix; O(1) edge checks matter most","Adjacency matrix; lists waste memory per edge","Either; both take O(V + E) space"],0,"A matrix always uses V² = 10^12 cells, terabytes even at 1 byte each, although the graph is sparse. Lists use O(V + E) ≈ 4 million entries. Only the list uses O(V + E)."],
['h',"Prerequisites: PF→OOP, OOP→DS, DS→Algo, PF→DB, DS→OS (X→Y means X before Y). Which study order is valid?",["PF, DB, OOP, DS, OS, Algo","PF, OOP, DB, OS, DS, Algo","OOP, PF, DS, DB, Algo, OS","PF, DS, OOP, DB, Algo, OS"],0,"Check every edge. Option 1 satisfies all of them. Option 2 puts OS before DS. Option 3 puts OOP before PF. Option 4 puts DS before OOP. Topological orders aren't unique; DB can go anywhere after PF."],
['e',"A topological ordering of a graph exists only when the graph is:",["Directed and acyclic","Undirected and connected","Weighted with no negative edges","Directed and strongly connected"],0,"Topological order needs edge directions (u before v) and no cycles. A cycle would need a vertex to come before itself. A strongly connected graph with 2+ vertices always has a cycle."],
['m',"A results portal sorts students by marks but must keep students with equal marks in their existing alphabetical order. Which algorithm guarantees that?",["Merge sort, because it is stable","Quick sort, because it is fastest on average","Heap sort, because it sorts in place","Selection sort, because it swaps least"],0,"Keeping equal keys in their original relative order is **stability**. Merge sort is stable; quick, heap and selection sort are not (in their standard forms). Speed and in-place sorting don't guarantee it."],
['m',"Sensor readings arrive almost sorted: only a few values are slightly out of place. Which algorithm runs close to O(n) here?",["Insertion sort","Selection sort","Heap sort","Merge sort"],0,"Insertion sort only shifts each element as far as it is out of place, so nearly sorted input costs close to O(n). Selection sort always scans for the minimum (n²). Heap and merge sort stay O(n log n) whatever the input order."],
['h',"An AI-generated quick sort always uses the last element as the pivot. It is given 50,000 transaction IDs that are already sorted. What happens?",["Quadratic time and about 50,000 nested calls","n log n time; sorted input is its best case","Linear time, since no swaps are needed","Quadratic time, but only log n call depth"],0,"With a sorted array and a last-element pivot, every partition splits into n−1 and 0 elements. That's O(n²) comparisons (~1.25 billion) and recursion depth of about n, which risks a stack overflow. Use a random or median-of-three pivot."],
['h',"«[29, 10, 14, 37, 13]» is sorted ascending with **selection sort**. What does the array look like after the first 2 passes?",["10 13 14 37 29","10 14 13 29 37","10 14 29 37 13","10 13 29 37 14"],0,"Pass 1: the minimum (10) swaps with 29 → [10, 29, 14, 37, 13]. Pass 2: the minimum of the rest (13) swaps with 29 → [10, 13, 14, 37, 29]. The second option is what bubble sort gives after 2 passes; the third is insertion sort's."],
['e',"Which of these sorting algorithms never compares two keys with each other?",["Radix sort","Heap sort","Shell sort","Merge sort"],0,"Radix sort distributes keys by individual digits using counting, so it isn't comparison-based. That's how it can beat the O(n log n) lower bound for comparison sorts."],
['m',"What is the time complexity of this function?",["O(2^n)","O(n)","O(n²)","O(n log n)"],0,"Each call makes **two** calls on n−1: T(n) = 2T(n−1) + 1, so the call tree doubles at every level → O(2^n). It looks like a simple 'n-1' recursion, which is the trap.",String.raw`
int f(int n) {
    if (n <= 1) return 1;
    return f(n - 1) + f(n - 1);
}`],
['m',"What is the time complexity of this code?",["O(n log n)","O(n²)","O(n)","O(log n)"],0,"The outer loop runs n times. The inner loop doubles «j», so it runs about log₂ n times. n × log n.",String.raw`
for (int i = 0; i < n; i++)
    for (int j = 1; j < n; j *= 2)
        count++;`],
['h',"Two objects reference each other, and nothing else in the program references either one. Which garbage-collection approach, on its own, fails to reclaim them?",["Reference counting","Mark and sweep","Copying (stop-and-copy) collection","Generational tracing collection"],0,"Each object keeps the other's count at 1, so pure reference counting never frees the cycle. Tracing collectors (mark-sweep, copying, generational) start from the roots, find neither object reachable, and reclaim both."],
['e',"10, 20 and 30 are inserted in that order into an empty AVL tree. Which key is the root afterwards?",["20","10","30","10, because no rotation happens"],0,"After 30, node 10 has balance factor −2 (right-right case). A single left rotation at 10 makes 20 the root, with 10 and 30 as its children."],
['m',"A hospital ER system must always treat the most critical waiting patient next, and patients keep arriving. Which structure fits best?",["Priority queue backed by a binary heap","FIFO queue backed by a linked list","Stack backed by a dynamic array","Sorted array re-sorted on every arrival"],0,"A heap gives O(log n) insert and O(log n) remove of the highest-priority patient. A FIFO queue serves by arrival time, not severity. Re-sorting on every arrival costs O(n log n) each time."],
['m',"Why do database indexes use B-trees (high fan-out M-way trees) rather than binary search trees?",["Fewer levels means fewer disk reads per lookup","They use less memory per key than any BST","They never need rebalancing after an insert","They give O(1) lookups, like a hash table"],0,"Each B-tree node fills a disk page with hundreds of keys, so millions of rows fit in 3–4 levels, and a lookup costs 3–4 disk reads instead of ~20 for a binary tree. They do split and merge nodes to stay balanced, and lookups are O(log n), not O(1)."],
['e',"Which bracket sequence is NOT balanced?",["([)]","{[()]}","(()[])","[]{}()"],0,"In «([)]», the «)» arrives while the top of the stack is «[», a mismatch. Brackets must close in the reverse order they were opened."],
['m',"A browser needs 'Back' and 'Forward' buttons. Which design is correct?",["Two stacks: Back pops one, Forward pops the other","One queue: Back dequeues and Forward enqueues","One stack holding both directions of history","A priority queue keyed on page visit time"],0,"Back returns the most recently visited page (LIFO), so it's a stack. When you go back, the current page is pushed onto a Forward stack. Visiting a new page clears the Forward stack. A queue would return the *oldest* page."]
]});
