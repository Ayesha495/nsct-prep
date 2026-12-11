NSCT.course({id:'ai', name:'Artificial Intelligence', short:'AI', section:1,
intro:String.raw`The official outline covers search (uninformed, informed, local, adversarial), knowledge representation and reasoning, learning from examples, ANNs and NLP, and recent trends, with Python as the course language. "AI/ML practice" is one of the ten industry competencies, so expect evaluation metrics, overfitting and data-leakage questions as well as classic search traces.`,
lessons:[
['AI, agents and environments', String.raw`
**Artificial Intelligence**: building systems that perceive, reason, learn and act to achieve goals. The approaches range from **symbolic** (rules, logic, search; "knowledge-based systems") to **statistical/learning** (machine learning, neural networks).

## Agents
An **agent** perceives its environment through sensors and acts through actuators. A **rational agent** chooses the action that maximises its expected performance measure. Agent types: simple reflex → model-based reflex → goal-based → utility-based → learning agents.

## Environment properties
| Property | Example: one way | Example: the other |
|---|---|---|
| **Fully vs partially observable** | chess (the whole board is visible) | **poker** (hidden cards), driving in fog |
| Deterministic vs stochastic | 8-puzzle | dice games, real traffic |
| Episodic vs sequential | classifying separate images | chess (moves affect the future) |
| Static vs dynamic | crossword | self-driving |
| Discrete vs continuous | chess | robot arm control |
| Single vs multi-agent | Sudoku | football, auctions |

An opponent's unknown *plan* doesn't make chess partially observable. Observability is about the **state**.

## Knowledge-based systems
Separate the **knowledge base** (facts and rules) from the **inference engine**. **Expert systems** (MYCIN for diagnosis) encode a domain expert's rules. Strengths: explainable. Weaknesses: knowledge acquisition is a bottleneck, and they're brittle outside their rules.

## Python you'll see in AI questions
~~~
squares = [x * x for x in range(5) if x % 2 == 0]   # [0, 4, 16]
counts = {}
for w in "a b a c a".split():
    counts[w] = counts.get(w, 0) + 1                  # {'a': 3, 'b': 1, 'c': 1}
from collections import deque                         # BFS queue
q = deque([start]); q.append(x); q.popleft()
import heapq                                          # priority queue for UCS / A*
heapq.heappush(pq, (f, node)); f, node = heapq.heappop(pq)
~~~
`],
['Knowledge representation and reasoning', String.raw`
## Propositional logic
Symbols (P, Q), connectives ¬ ∧ ∨ → ↔. Key inference rules:
| Rule | From | Conclude |
|---|---|---|
| **Modus ponens** | P → Q, P | Q |
| **Modus tollens** | P → Q, ¬Q | ¬P |
| Resolution | P ∨ Q, ¬Q ∨ R | P ∨ R |
Fallacies the exam uses as distractors: *affirming the consequent* (P → Q, Q ⊢ P ✗) and *denying the antecedent* (P → Q, ¬P ⊢ ¬Q ✗).
"If it rains, the match is cancelled. The match was **not** cancelled" → **it didn't rain** (modus tollens).

## First-order logic (FOL)
Adds objects, predicates and quantifiers.
- "Every student who passes gets a certificate": **∀x (Student(x) ∧ Passes(x) → Certificate(x))**. With ∀, use **→**.
- "Some student failed": **∃x (Student(x) ∧ Failed(x))**. With ∃, use **∧**.
- Classic mistakes: «∀x (Student(x) ∧ ...)» claims *everything* is a student; «∃x (Student(x) → ...)» is true as soon as any non-student exists.

## Reasoning strategies
- **Forward chaining** (data-driven): start from known facts, apply rules, and derive new facts until the goal appears. Good for monitoring and alerts.
- **Backward chaining** (goal-driven): start from a hypothesis/goal and work backwards to see whether the facts support it. Good for diagnosis ("does this patient have dengue?"). Prolog works this way.

## Other representations
Semantic networks (nodes = concepts, edges = relations such as is-a), **frames** (objects with slots and default values), production rules (IF–THEN), ontologies.
`],
['Uninformed search', String.raw`
**Problem formulation**: initial state, actions, transition model, goal test, path cost. The **state space** is searched by expanding nodes.

| Strategy | Frontier | Complete? | Optimal? | Time | Space |
|---|---|---|---|---|---|
| **BFS** | FIFO queue | yes (finite branching) | **yes if all step costs are equal** | O(b^d) | **O(b^d)**: the memory killer |
| **Uniform-cost (UCS)** | priority queue by path cost g | yes (costs > 0) | **yes, with varying costs** | O(b^(C*/ε)) | same |
| **DFS** | LIFO stack | **no** (infinite/looping paths) | no | O(b^m) | **O(bm)**, small |
| Depth-limited | DFS with a depth limit L | no if L < d | no | O(b^L) | O(bL) |
| **Iterative deepening (IDDFS)** | DFS with L = 0, 1, 2, ... | yes | yes (uniform costs) | O(b^d) | **O(bd)** |
| Bidirectional | search from both ends | yes | yes (with BFS) | O(b^(d/2)) | O(b^(d/2)) |

(b = branching factor, d = depth of the shallowest goal, m = maximum depth.)

How to choose:
- Equal step costs and you need the fewest steps → **BFS** (if memory allows).
- **Different step costs** (km, rupees, minutes) → **UCS**. BFS would return the path with the fewest *edges*, not the cheapest.
- Huge tree, unknown depth, **tight memory** → **IDDFS**. It re-expands shallow levels, but that costs little because most nodes are at the deepest level.
`],
['Informed search and local search', String.raw`
A **heuristic** h(n) estimates the cost from n to the goal.

## Greedy best-first search
Expands the node with the lowest **h(n)**. Fast, but **not optimal** and not complete in general.

## A* search
Expands the node with the lowest **f(n) = g(n) + h(n)** (cost so far + estimated cost to go).
- **Admissible** h: never overestimates the true cost → A* (tree search) is **optimal**.
- **Consistent** (monotone) h: h(n) ≤ c(n, n′) + h(n′) for every edge → optimal with graph search as well; consistent implies admissible.
- 8-puzzle: "number of misplaced tiles" and "Manhattan distance" are both admissible (Manhattan dominates, so it's better). "2 × Manhattan" overestimates, so it isn't admissible.
- h = 0 everywhere turns A* into UCS.

Worked example: edges S→A 1, S→B 4, A→B 2, A→G 12, B→G 5; h(S) = 5, h(A) = 4, h(B) = 2, h(G) = 0.
1. Expand S: A (g 1, f 5), B (g 4, f 6).
2. Expand A (f 5): B via A has g 3, f 5 (better, update); G via A has g 13, f 13.
3. Expand B (f 5): G via B has g 8, f 8.
4. Expand G (f 8): done. **Path S→A→B→G, cost 8.**
Greedy best-first would pick S→B (h 2) → G: cost **9**, not optimal.

## Local search (only the current state matters, not the path)
- **Hill climbing**: move to the best neighbour. It gets stuck on **local maxima**, plateaus and ridges. Fixes: **random restarts**, sideways moves.
- **Simulated annealing**: sometimes accepts a **worse** move, with probability e^(−Δ/T). The temperature T decreases over time, so it explores early and settles later. This lets it **escape local optima**.
- Local beam search; **genetic algorithms** (population, fitness, selection, crossover, mutation).
Used for optimisation: timetabling, scheduling, routing.
`],
['Adversarial search: minimax and alpha-beta', String.raw`
Two-player, zero-sum, turn-taking games. **MAX** wants a high value, **MIN** wants a low one.

## Minimax
Evaluate the leaves with a utility function. Back values up the tree: MAX nodes take the **max** of their children, MIN nodes the **min**.
~~~
               MAX
        /       |        \
      MIN      MIN       MIN
     3 12 8   2  4  6   14  5  2
~~~
MIN values: 3, 2, 2 → MAX chooses **3**. Time O(b^m): infeasible for real chess, so depth-limited search with an evaluation function is used.

## Alpha-beta pruning
Gives the **same result as minimax** while skipping branches that can't affect the decision.
- α = the best value MAX is already guaranteed (along this path); β = the best value MIN is already guaranteed.
- Prune when **α ≥ β**.

On the tree above (left to right): the first MIN node is fully evaluated → 3, so α = 3. Second MIN node: its first leaf is 2 ≤ α, so MIN will end up ≤ 2 and MAX won't choose it → **prune 4 and 6**. Third MIN node: 14 (> 3, continue), 5 (> 3, continue), 2 → evaluated. **2 leaves pruned.**

With perfect move ordering, alpha-beta examines about O(b^(m/2)) nodes, letting it search **twice as deep** in the same time. Bad ordering → no pruning at all. Game playing also uses evaluation functions, cutoffs, and Monte Carlo tree search (used in modern Go programs).
`],
['Classic case studies', String.raw`
| System | Era | What it showed |
|---|---|---|
| **General Problem Solver (GPS)** | 1957–59, Newell and Simon | **means-ends analysis**: reduce the difference between the current state and the goal; aimed at general problem solving, but struggled on real-world complexity |
| **ELIZA** | 1966, Weizenbaum | a "psychotherapist" chatbot using **pattern matching and scripted transformations**, with no understanding. People still attributed understanding to it (the "ELIZA effect"), a lesson that applies to today's LLMs too |
| **STUDENT** | 1964, Bobrow | solved high-school **algebra word problems** stated in English, by translating them into equations |
| **MACSYMA** | late 1960s, MIT | **symbolic mathematics** (integration, simplification): an early successful knowledge-based system and ancestor of computer algebra systems |

The general lesson: early AI was strong in narrow, well-defined domains and brittle outside them.
`],
['Learning from examples', String.raw`
| Type | Data | Task | Examples |
|---|---|---|---|
| **Supervised** | labelled (x, y) | classification (category), regression (number) | spam filter, house prices |
| **Unsupervised** | unlabelled | clustering, dimensionality reduction | customer segments (k-means) |
| Reinforcement | rewards from actions | learn a policy | game agents, robotics |

## Workflow and pitfalls
Split the data: **train / validation / test**. Cross-validation (k-fold) gives a more reliable estimate.
- **Overfitting**: excellent on training data, poor on test data (99% vs 62%). The model memorised noise. Fixes: more data, simpler model, regularisation, early stopping, dropout, pruning.
- **Underfitting**: poor on both. The model is too simple.
- **Data leakage**: information from the test set leaks into training, so the test score is falsely optimistic. Classic: fitting a scaler or feature selection on the **whole** dataset before splitting. Split first; fit preprocessing on the training set only.

## Algorithms
- **k-NN**: classify by majority vote of the k nearest neighbours. The answer can change with k. No training phase; slow prediction; needs feature scaling.
- **Decision trees** (ID3): split on the attribute with the highest **information gain** (largest drop in entropy). A split that produces pure child nodes is best. Entropy of a 50/50 node = 1 bit; of a pure node = 0. Prone to overfitting → prune.
- **Naive Bayes**: applies Bayes' theorem assuming features are **conditionally independent given the class** (that's the "naive" part). Fast; good for text.
- Linear regression (predicts a number, least squares) and logistic regression (classification probability).

## Evaluation
| | Predicted positive | Predicted negative |
|---|---|---|
| Actually positive | TP | FN |
| Actually negative | FP | TN |
- Accuracy = (TP + TN) / total. **Misleading with class imbalance**: predicting "not fraud" for everything is 99% accurate if fraud is 1%.
- **Precision** = TP / (TP + FP): when it says positive, how often is it right? Matters when **false alarms are costly**.
- **Recall** (sensitivity) = TP / (TP + FN): what fraction of real positives does it catch? Matters when **misses are costly** (disease screening, floods, fraud).
- F1 = 2PR / (P + R).
Example: TP 40, FP 10, FN 60, TN 890 → accuracy 93%, precision 0.8, recall 0.4.
Raising the decision threshold usually raises precision and lowers recall (the ROC/precision-recall trade-off). The official Part B scenario turns "≥ 6 hours of warning, ≤ 1 false alarm per season" into exactly this trade-off.
`],
['Neural networks, NLP and recent trends', String.raw`
## Neurons and perceptrons
A neuron computes a weighted sum plus a bias, then applies an **activation** (step, sigmoid, tanh, **ReLU**).
Perceptron with w = (2, −1), bias −1, output 1 if the sum ≥ 0: input (1, 1) → 2 − 1 − 1 = 0 → **1**; input (0, 1) → −2 → **0**.
A single perceptron can only separate **linearly separable** classes: it learns AND and OR but **not XOR**. Multi-layer networks (hidden layers + non-linear activations) can.

## Training
Forward pass → loss → **backpropagation** computes gradients → **gradient descent** updates the weights: w ← w − η·∂L/∂w.
- Learning rate η **too high** → the loss oscillates or diverges. **Too low** → very slow training.
- Epoch = one pass over the data; mini-batches; vanishing gradients in deep networks (ReLU and residual connections help).
- Architectures: CNNs (images), RNNs/LSTMs (sequences), **transformers** (attention; the basis of LLMs).

## NLP basics
Tokenisation, stop words, stemming/lemmatisation, **bag of words** (counts; **loses word order**: "dog bites man" = "man bites dog"), TF-IDF (downweights common words), n-grams (keep local order), word embeddings (similar meanings → nearby vectors), language models (predict the next token).

## Recent trends and responsible use
- **Large language models**: generative, prompt-driven, few-shot. Weaknesses: **hallucination** (confident, invented facts or citations), outdated knowledge, bias, prompt injection.
- **RAG** (retrieval-augmented generation): ground answers in retrieved documents. Always verify claims against primary sources.
- Bias and fairness (training data reflects society), explainability, privacy, energy use.
- This is why the NSCT includes AI-generated code to check, and the Part B prompt-writing task.
`],
['Traps checklist', String.raw`
1. BFS is optimal only with **equal step costs**; otherwise use UCS.
2. DFS is **not complete** with infinite/cyclic paths; IDDFS gives BFS's guarantees with DFS's memory.
3. A* is optimal with an **admissible** heuristic (never overestimates); greedy best-first isn't optimal.
4. f = g + h. Don't forget g.
5. Alpha-beta gives the **same answer** as minimax, just faster; prune when α ≥ β.
6. Hill climbing → local maxima; simulated annealing accepts worse moves to escape.
7. **Modus tollens** vs the fallacies (affirming the consequent).
8. ∀ goes with →; ∃ goes with ∧.
9. **Forward** = data-driven; **backward** = goal-driven.
10. **Accuracy lies with imbalanced data**; precision = how trustworthy an alarm is; recall = how many real cases you catch.
11. Overfitting = train ≫ test. Leakage = preprocessing fitted before the split.
12. A single perceptron can't do XOR.
13. Bag of words loses order.
`]
],
qs:[
['e',"All moves cost the same and you need the solution with the fewest moves. Memory isn't a concern. Which search should you use?",["Breadth-first search","Depth-first search","Greedy best-first search","Hill climbing"],0,"With equal step costs, BFS finds the shallowest goal first, which is the fewest moves, so it's optimal. DFS may return a deep solution; greedy and hill climbing aren't optimal."],
['m',"A delivery app's map has roads of different lengths (in km). It needs the cheapest route, and no heuristic is available. Which search is optimal?",["Uniform-cost search","Breadth-first search","Depth-first search","Depth-limited search"],0,"UCS always expands the lowest path-cost node, so it's optimal with varying positive costs. BFS minimises the *number of roads*, not the total km."],
['m',"A puzzle solver faces a very large search tree whose solution depth is unknown. Memory is tight and all steps cost the same. Which strategy fits best?",["Iterative deepening DFS","Breadth-first search","Plain depth-first search","Greedy best-first search"],0,"IDDFS is complete and optimal for uniform costs like BFS, but uses only O(bd) memory like DFS. BFS's O(b^d) memory is the problem here, and plain DFS can wander down an infinite branch."],
['m',"Which heuristic is admissible for the 8-puzzle?",["Number of misplaced tiles","Twice the Manhattan distance","Manhattan distance plus one","Eight, the number of tiles, always"],0,"Every misplaced tile needs at least one move, so this never overestimates. Doubling or adding to Manhattan distance can overestimate (e.g. +1 at a goal state where the true cost is 0). A constant 8 overestimates near the goal."],
['h',"Edges: S→A 1, S→B 4, A→B 2, A→G 12, B→G 5. Heuristic: h(S)=5, h(A)=4, h(B)=2, h(G)=0. What path and cost does A* return?",["S→A→B→G with cost 8","S→B→G with cost 9","S→A→G with cost 13","S→B→G with cost 6"],0,"Expand S: A (f 5), B (f 6). Expand A: B improves to g 3 (f 5); G via A has f 13. Expand B: G with g 8 (f 8). Expand G → cost 8. S→B→G (cost 9) is what greedy best-first returns, because it ignores g."],
['m',"A MAX root has three MIN children with leaves (3, 12, 8), (2, 4, 6) and (14, 5, 2). What is the root's minimax value?",["3","12","14","2"],0,"Each MIN node takes the minimum of its leaves: 3, 2 and 2. MAX takes the maximum of those: 3. 14 is the trap of choosing the biggest leaf, ignoring that MIN gets to reply."],
['h',"On the same tree (MIN children (3, 12, 8), (2, 4, 6), (14, 5, 2)), alpha-beta pruning evaluates leaves left to right. How many leaves are pruned?",["2","4","0","3"],0,"The first child gives 3, so α = 3. In the second child, the first leaf 2 ≤ α already shows that MIN will give at most 2, so 4 and 6 are pruned. In the third child, 14 and 5 are both above 3, so evaluation continues to the final 2. Only 2 leaves are pruned."],
['e',"How does alpha-beta pruning compare with plain minimax?",["Same move chosen, fewer nodes examined","A better move than minimax finds","A faster but approximate result","A different value at the root node"],0,"Alpha-beta only skips branches that provably can't change the decision, so the result is identical. The gain is speed, up to twice the search depth with good move ordering."],
['m',"A hill-climbing timetable optimiser keeps stopping at a timetable that's worse than the best one known, because no single swap improves it. What is happening, and what's a standard fix?",["A local maximum; use random restarts","A global maximum; run the search longer","Underfitting; add more training data","A plateau; switch to depth-first search"],0,"Hill climbing stops when no neighbour is better: a local maximum. Random restarts, or simulated annealing (which accepts some worse moves), let the search escape it. If a better timetable exists, this one isn't the global maximum."],
['m',"Why does simulated annealing sometimes accept a move that makes the solution worse?",["To escape local optima early in the search","Because it can't compute which move is better","To make the search fully deterministic","Because it guarantees an optimal answer quickly"],0,"Accepting worse moves with probability e^(−Δ/T), while T is high, lets it explore beyond local peaks. As T cools it behaves like hill climbing. It guarantees optimality only with an impractically slow cooling schedule."],
['m',"A model scores 99% accuracy on its training data but 62% on unseen test data. What is the most likely diagnosis and remedy?",["Overfitting; simplify or regularise the model","Underfitting; add more layers and epochs","Data leakage; the test set is too easy","Nothing; test accuracy is always lower"],0,"A huge gap between train and test performance means the model memorised the training data. More capacity would make it worse. Leakage typically makes test scores look *too good*, not too bad."],
['h',"A fraud model produces TP = 40, FP = 10, FN = 60, TN = 890. What are its accuracy, precision and recall?",["93%, 0.8, 0.4","93%, 0.4, 0.8","89%, 0.8, 0.4","93%, 0.8, 0.67"],0,"Accuracy = (40 + 890)/1000 = 93%. Precision = 40/(40 + 10) = 0.8. Recall = 40/(40 + 60) = 0.4. The high accuracy hides the fact that it misses 60% of the fraud."],
['m',"Only 1% of transactions are fraudulent. A model that labels **every** transaction as legitimate scores 99% accuracy. Which metric exposes how useless it is?",["Recall on the fraud class","Overall accuracy","Precision on the legitimate class","Training-set accuracy"],0,"It catches 0 of the frauds, so fraud recall = 0. Accuracy (and precision on the majority class) look excellent because the classes are imbalanced."],
['m',"In TB screening, missing an infected patient is far worse than a false alarm, which only leads to a cheap follow-up test. Which metric should the model maximise?",["Recall (sensitivity)","Precision","Overall accuracy","Specificity"],0,"Recall = TP/(TP + FN), the share of real cases caught. When misses (FN) are costly, prioritise recall and accept more false positives. Precision is the priority when false alarms are the expensive mistake."],
['e',"A telecom company wants to group its customers into segments with similar usage, but has no predefined labels. What kind of task is this?",["Unsupervised learning (clustering)","Supervised classification","Supervised regression","Reinforcement learning"],0,"No labels and finding natural groups is clustering (e.g. k-means), which is unsupervised. Classification and regression both need labelled examples."],
['m',"A point's neighbours, sorted by distance, have labels A, B, B, A, A. What does k-NN predict with k = 3, and with k = 5?",["B for k=3, A for k=5","A for k=3, A for k=5","B for k=3, B for k=5","A for k=3, B for k=5"],0,"k = 3: the nearest three are A, B, B → B wins 2–1. k = 5: A, B, B, A, A → A wins 3–2. The prediction depends on k, which is why k is tuned with validation data."],
['m',"A node is split 50/50 between 'pass' and 'fail'. Which attribute will ID3 choose to split on first?",["One whose children are pure all-pass and all-fail","One whose children each stay 50/50 pass/fail","One with the most distinct values, regardless of purity","One that sends every example to a single child"],0,"ID3 maximises information gain = the drop in entropy. Pure children (entropy 0) from a 50/50 parent (entropy 1) give the maximum gain of 1 bit. 50/50 children, or no split at all, give zero gain."],
['m',"A perceptron has weights (2, −1), bias −1, and outputs 1 if the weighted sum plus bias is ≥ 0. What are its outputs for inputs (1, 1) and (0, 1)?",["1 and 0","0 and 0","1 and 1","0 and 1"],0,"(1, 1): 2 − 1 − 1 = 0 ≥ 0 → 1. (0, 1): 0 − 1 − 1 = −2 → 0. The trap is the boundary case: a sum of exactly 0 counts as ≥ 0."],
['e',"Why can't a single-layer perceptron learn XOR?",["XOR isn't linearly separable","XOR needs more than two inputs","Perceptrons only accept real numbers","XOR has too many training examples"],0,"A perceptron draws one straight line (hyperplane). XOR's positive points (0,1) and (1,0) sit diagonally opposite each other, so no single line separates them. A hidden layer fixes this."],
['m',"During neural network training, the loss jumps around wildly and grows epoch after epoch. What is the most likely cause?",["The learning rate is too high","The learning rate is too low","There is too little training data","The test set is too small"],0,"Overly large gradient steps overshoot the minimum and diverge. Too low a learning rate causes slow, steady progress, not explosions. Small datasets cause overfitting, not divergence."],
['e',"What is the 'naive' assumption in Naive Bayes?",["Features are independent given the class","All classes have equal prior probability","Features follow a uniform distribution","The training data contains no noise"],0,"It assumes P(x₁, ..., xₙ | class) = ∏ P(xᵢ | class): features are conditionally independent given the class. That's rarely exactly true, yet it often works well, e.g. for spam filtering."],
['m',"A medical expert system starts from the hypothesis 'the patient has dengue' and checks which facts and tests support it. Which reasoning strategy is this?",["Backward chaining (goal-driven)","Forward chaining (data-driven)","Breadth-first search","Means-ends analysis"],0,"Starting from a goal and working back to the supporting facts is backward chaining, which suits diagnosis. Forward chaining starts from facts and derives whatever follows."],
['m',"Rule: 'If it rains, the match is cancelled.' Fact: 'The match was not cancelled.' What follows logically?",["It did not rain","It rained","Nothing can be concluded","The match was postponed"],0,"P → Q together with ¬Q gives ¬P (modus tollens). Had the fact been 'the match was cancelled', nothing would follow: concluding 'it rained' would be affirming the consequent."],
['h',"Which formula correctly says 'Every student who passes the NSCT gets a certificate'?",["∀x (Student(x) ∧ Passes(x) → Certificate(x))","∀x (Student(x) ∧ Passes(x) ∧ Certificate(x))","∃x (Student(x) ∧ Passes(x) → Certificate(x))","∀x (Certificate(x) → Student(x) ∧ Passes(x))"],0,"Universal statements use →: for anything that is a student and passes, it gets a certificate. The ∧ version claims that everything is a passing, certified student. The ∃ version is far too weak, and the last one reverses the direction."],
['m',"Why is ELIZA (1966) still cited as a landmark?",["It held conversations by pattern matching without understanding","It was the first program to beat a chess champion","It solved algebra word problems written in English","It performed symbolic integration like a mathematician"],0,"ELIZA transformed user input with scripted patterns, yet people believed it understood them (the 'ELIZA effect'). Solving word problems was STUDENT; symbolic mathematics was MACSYMA."],
['m',"A bag-of-words model gives 'dog bites man' and 'man bites dog' identical feature vectors. Why?",["It counts words but discards their order","It removes 'dog' and 'man' as stop words","It stems both words to the same root","It needs embeddings to read the words"],0,"Bag of words keeps only word counts. Both sentences have the same words, once each. n-grams or sequence models (RNNs, transformers) keep order information."],
['m',"While drafting a report, an AI assistant cites 'HEC Circular 47/2024' to support a claim, but no such circular exists. What is this, and what's the right practice?",["Hallucination; verify claims against primary sources","Overfitting; retrain the assistant on HEC data","A prompt injection; ignore the assistant's output","Expected behaviour; AI citations are always real"],0,"LLMs can generate fluent but invented facts and references. Treat AI output as a draft and check it against the official source. Grounding the model with retrieved documents (RAG) reduces, but doesn't eliminate, the problem."],
['h',"An AI tool wrote this evaluation code and it reports 97% test accuracy. What's wrong?",["The scaler saw the test data; split first, fit on train only","test_size must be 0.5 for a fair estimate","fit_transform must be called after model.fit","Nothing; scaling can never affect evaluation"],0,"Fitting the scaler on all the data leaks test-set statistics (mean, variance) into training, so the score is optimistic. Split first, fit the scaler on X_train, then transform both sets. This is **data leakage**.",String.raw`
X = scaler.fit_transform(X)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2)
model.fit(X_train, y_train)
print(model.score(X_test, y_test))`],
['m',"Which of these environments is partially observable?",["Poker, because opponents' cards are hidden","Chess, because the opponent's plan is unknown","The 8-puzzle, because the tiles keep moving","Sudoku, because some cells start out empty"],0,"Observability concerns the current **state**. In poker, part of the state (others' cards) is hidden. In chess, 8-puzzle and Sudoku the entire state is visible; not knowing an opponent's intentions doesn't make the state hidden."],
['e',"What does this Python code print?",["[0, 4, 16]","[0, 1, 4, 9, 16]","[4, 16]","[1, 9]"],0,"range(5) gives 0–4. The filter keeps the even values 0, 2, 4, and squaring gives [0, 4, 16]. Don't forget that 0 is even.",String.raw`
print([x * x for x in range(5) if x % 2 == 0])`],
['e',"What does this Python code print?",["3","1","5","KeyError"],0,"«d.get(w, 0)» returns 0 for an unseen word, so each occurrence adds 1. 'a' appears 3 times. There's no KeyError because get() supplies the default.",String.raw`
d = {}
for w in "a b a c a".split():
    d[w] = d.get(w, 0) + 1
print(d["a"])`]
]});
