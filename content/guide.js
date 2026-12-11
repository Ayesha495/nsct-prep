NSCT.guide = {
overview: String.raw`
> **Unofficial, free study aid.** Not affiliated with or endorsed by HEC. Built from HEC's public NSCT 2027 specification; all questions and lessons are original. Answers were checked carefully, but if something looks wrong, check a textbook and report it.

**Who it's for:** Section I (75% of Part A) and Part B are the same for **every computing program** (CS, SE, AI, Data Science, Cyber Security, IT, IS, Bioinformatics, Multimedia & Gaming, Computer Engineering), so all of that applies to you whatever you study. Section II differs by program; this version covers **Software Engineering** only. Other students: use the Section I courses, the **Section I only** mock, and the Prompt lab.

> Everything here follows HEC's official NSCT 2027 "Framework, Design and Specification" document. Rumours about "20% problem solving" or a separate "DSA paper" come from the 2026 format and are outdated.

## The exam in one table
| Part | What | Time | Marks |
|---|---|---|---|
| Part A, Section I | 10 Computing Core courses, 10% each (75% of Part A) | 2 hours for all of Part A | Equal marks per MCQ |
| Part A, Section II | 3 courses from your own program (25% of Part A). Here: Software Engineering, i.e. Software Construction & Development, Software Quality Engineering, Software Requirement Engineering | (shared) | Equal marks per MCQ |
| Part B | Write one prompt for an AI assistant about a messy real-world scenario | 30 minutes | 100, on a 5-criterion rubric |

## Rules that change how you play
- About **50–70 MCQs** in 2 hours, so roughly 2 minutes each. Four options, exactly one best answer.
- **No negative marking.** Never leave a question blank. If time is running out, guess.
- **No calculator.** All arithmetic is designed to be done by hand, so practise doing it by hand.
- Code appears only in **C/C++, Java, Python and standard SQL**, at most 15 lines.
- Printed assumptions: 64-bit system (int = 4 bytes, double = 8 bytes, pointer = 8 bytes); 1 MB = 10^6 bytes; 1 Mbps = 10^6 bits/s.
- Questions are scenario-based ("a wallet app", "an admissions portal") and some show **AI-generated code, queries or designs** and ask you to find the flaw.
- Cognitive mix: Understand 25%, Apply 30%, Analyze 25%, Evaluate 20%. Three quarters of the paper asks you to *use* knowledge, not recite it.
- Two sittings a year: January (main, mandatory) and a later improvement sitting.

## How to use this app
1. Read **How to beat the MCQs** once, now.
2. Follow the **Study plan**. For each course: read the lessons in order, then do Easy → Medium → Hard.
3. Wrong answers go to **My mistakes**. Clear that list every few days.
4. From week 3, take a **Full mock test** every few days, and do the **Prompt lab** at least four times before the exam.

The questions here are deliberately written to trap you: plausible wrong options built from real student mistakes, options of similar length, and the correct answer is not the longest or "most complete-sounding" one. If you can score 80% on Hard questions here, the real paper should feel fair.
`,

traps: String.raw`
NSCT questions are written by setters who are told to make **"the other three plausible and based on common student errors"**, and the questions are kept only if every wrong option fools at least 5% of students. That means each wrong option is *designed* to catch a specific mistake. Learn the mistakes and you see the trap.

## 1. Read the stem, cover the options
The setters' rule: a question "must be answerable without looking at the options". So do that. Read the stem, work out your answer, *then* look. If your answer is there, pick it. If you read options first, the distractors steer your thinking.

## 2. The classic traps, by type
| Trap | What it looks like | Defence |
|---|---|---|
| Off-by-one | Loop «for(i=0;i<=n;i++)» runs n+1 times, not n | Trace the first and last iteration by hand |
| Integer division | «7/2» is 3 in C/C++/Java, 3.5 in Python 3 | Check the types of *both* operands |
| Bits vs bytes | 100 MB over 20 Mbps — forgetting ×8 gives 5 s instead of 40 s | Convert everything to bits first |
| Best vs worst vs average | Quick sort is O(n²) worst, O(n log n) average | Read whether the stem says "worst case" |
| Near-synonyms | Verification vs validation; aggregation vs composition; process vs thread | Learn the one-line difference for each pair |
| Swapped direction | "A calls B" vs "B calls A"; client vs server; precision vs recall | Re-read who does what to whom |
| True but irrelevant | An option that is a correct fact but doesn't answer *this* question | Ask: does this option answer what was asked? |
| Partly right | Right idea, one wrong detail (e.g. right algorithm, wrong complexity) | Check every word of the option |
| Pass-by-value | A function that "changes" a variable but received a copy | Look for «&», pointers, or object references |
| Scope of a fix | "Add an index" vs "normalise the table" — both help, one fixes the stated problem | Match the fix to the symptom in the stem |

## 3. Code-reading questions
- Write down a small table of variable values as you trace. Do not trace in your head.
- Watch for: «=» vs «==», missing «break» in «switch», integer overflow, «i++» vs «++i» in an expression, shadowed variables, array index out of bounds, uninitialised variables, short-circuit «&&»/«||» skipping a side effect.
- In Python, watch for mutable default arguments, «is» vs «==», slicing ends being exclusive, and lists being shared by reference.

## 4. "Which is BEST" questions (Evaluate level, 20% of the paper)
Several options will be *acceptable*. Only one fits *every* constraint in the stem. Underline the constraints (budget, latency, team skill, consistency needed, offline). Eliminate any option that breaks one of them. The survivor wins even if it sounds less impressive.

## 5. AI-generated code questions
The stem says "an AI assistant produced this code/query". Assume it is wrong somewhere. Typical planted flaws: SQL injection via string concatenation, off-by-one, missing null/empty checks, wrong join type, race conditions, recursion with no base case, hard-coded secrets, «WHERE» filtering an aggregate that needed «HAVING».

## 6. Things that do NOT predict the answer
- Length of the option. Here and in the real exam, the key is not allowed to be the longest.
- Words copied from the stem. Setters are told to avoid that clue, so a word-match is as likely to be a trap.
- "Absolute" words (always/never). Sometimes the absolute is correct (e.g. "a primary key can never be NULL").

## 7. Time
2 hours ÷ ~60 questions ≈ 2 minutes each. If a question takes over 3 minutes, pick your best guess, flag it mentally, move on, and come back at the end. No negative marking means a blank is always the worst choice.
`,

mock: String.raw`
- **Not a Software Engineering student?** Use the **Section I only** mock: 45 questions in 90 minutes (Section I is 75% of the paper, so 75% of the time).
- **60 questions, 2 hours**, built to the official blueprint: 45 from Section I (the 10 core courses) and 15 from Section II (5 each from Construction, Quality and Requirements).
- No feedback until you submit, the same as the real CBT. You can move between questions.
- No negative marking: answer everything.
- At the end you get a score per course and a full review with explanations. Every answer also feeds **My mistakes**.
- Do the Part B prompt task separately in the **Prompt lab** with its 30-minute timer.

> Simulate exam conditions: no notes, no calculator, phone away, one sitting.
`,

plan: {
intro: String.raw`
The main sitting is in **January**. This is a 28-day plan of about 4–5 hours a day. If you have more time, take two days for each day below. If you have less, follow the order anyway and skip nothing in week 1: programming, OOP and data structures are the foundation the other courses build on.

Each day: read the lessons, do the Easy and Medium questions the same day, and do Hard questions the next morning before starting the new topic. Tick the day off when done.
`,
days: [
["Programming Fundamentals, lessons 1–4", "How programs run, variables and types, operators, if/else. Practise Easy questions."],
["Programming Fundamentals, lessons 5–8", "Loops, arrays, functions and the call stack, strings. All PF questions."],
["Programming Fundamentals, lessons 9–11", "Pointers and references, memory, file I/O. Redo PF wrong answers."],
["Object Oriented Programming, all lessons", "Classes, constructors, static, overloading. Easy + Medium OOP."],
["OOP: inheritance, polymorphism, templates, exceptions", "Hard OOP questions. Re-trace every code question you missed."],
["Data Structures, lessons 1–4", "Big-O, arrays vs linked lists, stacks, queues."],
["Data Structures, lessons 5–8", "Recursion, sorting, searching, hashing. Medium DS questions."],
["Data Structures, lessons 9–11", "Trees, BST, heaps, graphs, BFS/DFS. Hard DS questions."],
["Analysis of Algorithms, all lessons", "Asymptotics, recurrences, divide and conquer, greedy, DP, graph algorithms, string matching."],
["Algorithms practice + review", "All Algorithms questions. Retry every DS and PF mistake."],
["Database Systems, lessons 1–4", "Relational model, keys, ER, relational algebra, SQL."],
["Database Systems, lessons 5–7", "Normalisation, transactions, indexes, NoSQL. All DB questions."],
["Operating Systems, lessons 1–4", "Processes, threads, scheduling (practise Gantt charts by hand)."],
["Operating Systems, lessons 5–8", "Synchronisation, deadlock, memory, paging, file systems. All OS questions."],
["Computer Networks, all lessons", "Layers, subnetting by hand, TCP/UDP, throughput maths."],
["Networks practice + first mock test", "Take Full mock #1. Read every explanation, even for right answers."],
["Information Security, all lessons", "CIA, crypto, hashing, signatures, access control, OWASP, firewalls/IDS."],
["Artificial Intelligence, all lessons", "Search (BFS, DFS, UCS, A*), minimax and alpha-beta, ML basics, metrics."],
["Software Engineering (core), all lessons", "Process models, Agile/Scrum, requirements, UML, design patterns, testing, estimation."],
["Software Construction & Development", "Coding standards, Git, CI, debugging, TDD, refactoring."],
["Software Quality Engineering", "Quality models, V&V, test design (BVA, equivalence classes), coverage, metrics."],
["Software Requirement Engineering", "Elicitation, FR/NFR, use cases, user stories, SRS, traceability, change management."],
["Prompt lab: read the lesson, write scenario 1", "Time yourself. Score honestly. Then compare with the model prompt."],
["Full mock #2 + prompt scenario 2", "Spend the evening on the weakest two courses from the mock report."],
["Weak-course day", "Re-read lessons for your two weakest courses. Hard questions only."],
["Full mock #3 + prompt scenario 3", "Aim for 75%+. Clear My mistakes."],
["Hard questions across all courses + prompt scenario 4", "Practice quiz, all courses, Hard only, 40 questions."],
["Light review", "Read 'How to beat the MCQs' and each course's Traps lesson. Sleep early."]
]}
};
