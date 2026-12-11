NSCT.course({id:'sqe', name:'Software Quality Engineering', short:'SQE', section:2,
intro:String.raw`Section II, BSSE paper (about 8.3% of Part A). HEC's outline: quality concepts and cost of quality, quality models and standards (ISO 9001, ISO/IEC 25010, CMMI), SQA planning, reviews and inspections, verification vs validation, test levels and techniques, test design (equivalence partitioning, boundary values, decision tables, coverage), test automation, defect management, quality metrics and process improvement. Expect small calculations (boundary values, cyclomatic complexity, defect density, DRE) and "which technique fits" questions.`,
lessons:[
['Quality, cost of quality and standards', String.raw`
**Quality** = conformance to requirements **and** fitness for use. Quality is built in by process, not added by testing at the end.

## Error → fault → failure
- **Error (mistake)**: a human action that's wrong (a misread requirement).
- **Fault (defect, bug)**: the wrong thing in the artefact (code, design, spec).
- **Failure**: the system visibly behaves wrongly **when the fault is executed**. A fault in code that never runs causes no failure.

## Cost of Quality (CoQ)
| Category | Examples |
|---|---|
| **Prevention** | training, standards, process improvement, design reviews *planning* |
| **Appraisal** | reviews, inspections, testing, audits (finding defects) |
| **Internal failure** | rework and retesting **before** release |
| **External failure** | defects found **by customers**: support, patches, refunds, reputation — the most expensive |
The later a defect is found, the more it costs (a requirements defect fixed in production can cost 10–100× more). So prevent early and review early.

## Standards and models
| Name | What it is |
|---|---|
| **ISO 9001** | generic **quality management system** standard for any organisation (process, documentation, continual improvement); certification by audit |
| **ISO/IEC 25010** | **product quality model**: functional suitability, performance efficiency, compatibility, usability (interaction capability), reliability, security, maintainability, portability (+ safety in the 2023 revision) |
| **CMMI** | process maturity model, 5 levels: 1 Initial (ad hoc, heroics) → 2 Managed (project-level planning and tracking) → 3 **Defined** (organisation-wide standard processes) → 4 Quantitatively Managed (statistical control, metrics) → 5 Optimizing (continuous improvement) |
| IEEE 730 | SQA plan standard |
| IEEE 829 / ISO/IEC/IEEE 29119 | test documentation and process |
Know which 25010 characteristic a requirement maps to: "recover within 5 min after a crash" → **reliability** (recoverability); "change tax rules without redeploying" → **maintainability** (modifiability); "runs on Android and iOS" → **portability**; "page loads in 2 s" → **performance efficiency**.
`],
['SQA, reviews and V&V', String.raw`
## SQA vs QC vs testing
- **Quality Assurance (QA)**: **process-oriented, preventive**: defining standards, audits, process improvement. "Are we following a good process?"
- **Quality Control (QC)**: **product-oriented, detective**: inspecting and testing deliverables to find defects.
- Testing is one QC activity.
An **SQA plan** lists: purpose and scope, standards to follow, reviews and audits, testing approach, defect reporting, tools, metrics, roles and responsibilities, records kept.

## Verification vs validation
- **Verification**: "**Are we building the product right?**" — does it match its specification? (reviews, inspections, static analysis, unit tests against the design)
- **Validation**: "**Are we building the right product?**" — does it meet the user's real needs? (acceptance testing, user demos, prototypes, beta tests)

## Static vs dynamic
- **Static**: examine without executing: reviews, walkthroughs, inspections, static analysis tools. Can find defects in requirements and design before any code exists.
- **Dynamic**: execute the software (testing).

## Review types (least → most formal)
| Type | Led by | Notes |
|---|---|---|
| Informal review | anyone | quick, no records |
| **Walkthrough** | **the author** | author explains the work; good for learning and shared understanding |
| Technical review | trained moderator/peers | technical decisions and alternatives |
| **Inspection (Fagan)** | **a trained moderator (not the author)** | defined roles (moderator, author, reader, recorder/scribe, inspectors), entry/exit criteria, **individual preparation with checklists**, logged defects and metrics. Most formal, most effective |
| Audit | independent party | checks compliance with standards/process |
Inspection aims to **find** defects, not fix them in the meeting, and judges the work, not the author.
`],
['Test levels and types', String.raw`
## Test levels (V-model pairing)
| Level | Tests | Based on | Usually by |
|---|---|---|---|
| **Unit / component** | single units in isolation | detailed design / code | developers |
| **Integration** | interfaces between units | architecture design | developers/testers |
| **System** | whole system, functional + non-functional | requirements spec | independent test team |
| **Acceptance** (UAT, alpha, beta, contractual) | fitness for use | user needs, business processes | users/customers |
In the V-model each development phase on the left pairs with a test level on the right: requirements ↔ acceptance, system spec ↔ system test, architecture ↔ integration, detailed design ↔ unit.

## Integration approaches
- **Big bang**: integrate everything at once; faults are hard to localise.
- **Top-down**: start at the top modules; missing lower modules replaced by **stubs**.
- **Bottom-up**: start at the bottom; missing higher modules replaced by **drivers** (code that calls the module under test).
- Sandwich: both together.

## Alpha vs beta
- **Alpha**: users test **at the developer's site**, in a controlled environment.
- **Beta**: real users test **at their own sites** in real conditions, before general release.

## Regression vs re-testing
- **Re-testing (confirmation)**: rerun the failed test to confirm **this** defect is fixed.
- **Regression testing**: rerun earlier tests to check the change **didn't break something else**. Prime candidate for automation.

## Non-functional testing
Performance: **load** (expected load), **stress** (beyond limits to find the breaking point and recovery), **spike** (sudden bursts), **endurance/soak** (long duration: memory leaks), volume. Also usability, security (penetration), compatibility, recovery testing.
**Smoke testing**: a quick check that the build's main functions work before deeper testing. **Sanity**: narrow check of a specific fix. **Exploratory**: simultaneous learning, test design and execution, guided by charters.
`],
['Black-box test design', String.raw`
Black-box (specification-based) techniques derive tests from what the system should do, without looking at the code.

## Equivalence partitioning (EP)
Split inputs into classes that the system should treat the same way; **one test per partition** is enough. Include **invalid** partitions.
Example: a valid age is 18–60 → partitions: **< 18** (invalid), **18–60** (valid), **> 60** (invalid) → minimum **3** tests.

## Boundary value analysis (BVA)
Defects cluster at the edges. For a range min..max:
- **2-value BVA**: each boundary and its nearest neighbour outside → for 18–60: **17, 18, 60, 61** (4 values).
- **3-value BVA**: the boundary and both neighbours → 17, 18, 19, 59, 60, 61 (6 values).
Unless a question says otherwise, assume the 2-value form.

## Decision tables
For business rules with combinations of conditions. **n** independent Boolean conditions → **2ⁿ** rules (columns) before simplification. Example: 3 conditions (member? order > 5000? coupon?) → **8** combinations. Columns with "don't care" entries can be collapsed.

## State transition testing
For systems whose behaviour depends on state and events (an ATM card: active → 3 wrong PINs → blocked). Tests cover states, valid transitions and **invalid transitions** (e.g. withdraw while blocked). "0-switch coverage" = every valid transition once.

## Use-case and other techniques
Use-case testing (main and alternative flows), pairwise/all-pairs (cover every pair of parameter values with far fewer tests than all combinations), error guessing (experience-based).
`],
['White-box testing and coverage', String.raw`
White-box (structure-based) techniques use the code.

## Coverage levels
| Coverage | Every … executed at least once |
|---|---|
| **Statement** | statement |
| **Branch / decision** | outcome of each decision (both **true and false**) |
| Condition | atomic condition both true and false |
| MC/DC | each condition shown to independently affect the decision (aviation) |
| **Path** | possible path through the code (usually infeasible with loops) |
**100% branch coverage implies 100% statement coverage, not the reverse.**
Classic trap: «if (x > 0) y = 1;» with no else. One test with x = 5 gives **100% statement** coverage but only **50% branch** coverage (the false branch never ran).

## Cyclomatic complexity (McCabe)
Measures independent paths through a function.
- **V(G) = E − N + 2P** (edges, nodes, connected components; P = 1 for one function).
- **V(G) = number of decision points + 1** (each «if», «while», «for», «case», and each «&&»/«||» in a condition, if counting conditions).
- **V(G) = number of enclosed regions + 1** in a planar graph.
V(G) = the **minimum number of test cases for basis-path coverage** and an upper bound for branch coverage tests. Values above ~10 suggest the function should be split.
Example: a function with two separate «if» statements and one «while» loop → 3 decisions → V(G) = **4**.

## Static analysis
Tools (linters, SonarQube, compilers' warnings) find unreachable code, unused variables, possible null dereferences, security issues and complexity, **without running** the program. Data-flow anomalies: a variable defined then defined again before use, or used before it's defined.
`],
['Defects, metrics and automation', String.raw`
## Defect life cycle
New → Assigned → Open (in progress) → Fixed → **Retest** → **Verified/Closed**, or Reopened if it fails retest. Other outcomes: Rejected (not a bug), Duplicate, Deferred (fix later).
**Severity** = impact on the system (technical; set by the tester). **Priority** = urgency of fixing (business; set by the product owner/manager). They can differ:
- **High severity, low priority**: crash in a rarely used admin report that's being retired next month.
- **Low severity, high priority**: the company logo or name is misspelt on the home page.

A good defect report: unique ID, short title, **steps to reproduce**, expected vs actual result, environment/version, severity, priority, attachments (screenshots/logs).

## Metrics (no calculator — the numbers are friendly)
| Metric | Formula |
|---|---|
| **Defect density** | defects ÷ size (per **KLOC** or per function point). 30 defects in 15,000 LOC → **2 per KLOC** |
| **Defect removal efficiency (DRE)** | defects found **before** release ÷ (before + after) × 100. 90 before, 10 after → **90%** |
| Defect leakage | defects found after a phase ÷ total, the complement view |
| Test coverage | items covered ÷ total items |
| MTBF | mean time between failures (reliability) |
| MTTR | mean time to repair |
| Availability | MTBF ÷ (MTBF + MTTR). 99 h ÷ (99 + 1) → **99%** |
Metrics guide improvement; they must **not** be used to punish individuals (people then game them).

## Test automation
Automate what is **repeated, stable and deterministic**: regression suites, smoke tests, data-driven checks, performance load generation. Keep manual: **exploratory**, usability and one-off tests, and features whose UI changes daily.
Automation costs money to build and **maintain**; its payoff comes from running many times.

## Process improvement
PDCA (Plan-Do-Check-Act), root cause analysis (5 Whys, fishbone/Ishikawa diagram), Pareto (80% of defects from 20% of modules → focus there), retrospectives, CMMI/SPICE assessments.
`],
['Traps checklist', String.raw`
1. Fault ≠ failure: a fault only causes a failure when executed.
2. Verification = built right (to spec); validation = right product (user needs).
3. QA = process/prevention; QC/testing = product/detection.
4. Walkthrough is led by the **author**; inspection by a trained **moderator**, with prep and checklists.
5. EP: one test per partition **including invalid ones**. BVA 2-value for 18–60 → 17, 18, 60, 61.
6. Decision table: n Boolean conditions → 2ⁿ rules.
7. 100% statement ≠ 100% branch. Branch implies statement.
8. V(G) = decisions + 1 = E − N + 2.
9. Top-down → stubs; bottom-up → drivers.
10. Retesting confirms the fix; regression checks nothing else broke.
11. Severity ≠ priority (misspelt logo: low severity, high priority).
12. DRE = before ÷ (before + after). Defect density per KLOC.
13. Stress = beyond limits; load = expected load; soak = long duration.
14. Don't automate exploratory/usability tests or rapidly changing UIs.
15. CMMI level 3 = Defined (organisation-wide); level 2 = Managed (project-level).
`]
],
qs:[
['e',"A developer misreads a requirement and writes «>» instead of «>=». The wrong line is in a function that no test or user ever calls. What exists?",["A fault, but no failure has occurred","A failure, but no fault exists in the code","Both a fault and a failure","Neither, because the code never runs"],0,"The misreading is the error (mistake); the wrong code is a fault (defect). A failure needs the faulty code to be executed and produce wrong behaviour, which hasn't happened yet."],
['e',"A reviewer asks: \"Does this payroll module correctly implement the tax rules written in the SRS?\" Which activity is this?",["Verification","Validation","Certification","Acceptance"],0,"Checking a product against its specification is verification ('building the product right'). Validation asks whether the specification itself meets users' real needs."],
['m',"Users try the new hospital booking system in their real clinics and report that the workflow doesn't match how receptionists actually work, even though it meets every written requirement. What kind of problem was found?",["A validation problem: the right product wasn't built","A verification problem: the spec wasn't followed","A regression problem caused by a recent change","A static analysis problem in the source code"],0,"The software matches the spec (verification passes) but doesn't meet real needs. That's what validation catches, which is why early prototypes and user involvement matter."],
['m',"Which activity is Quality Assurance rather than Quality Control?",["Auditing whether teams follow the defined review process","Running the regression suite on the release candidate","Logging defects found while testing the login page","Inspecting a design document for missing error cases"],0,"QA is process-oriented and preventive: defining and auditing processes. Testing and inspecting specific deliverables are QC (product-oriented, detecting defects)."],
['m',"In a Cost of Quality analysis, which item belongs to 'appraisal' costs?",["Running system tests on each release","Training developers in secure coding","Fixing bugs reported by customers","Rework after a failed internal test"],0,"Appraisal = evaluating products to find defects (testing, reviews, audits). Training is prevention; customer-reported bug fixes are external failure; rework before release is internal failure."],
['e',"Which cost-of-quality category is usually the most expensive per defect?",["External failure","Prevention","Appraisal","Internal failure"],0,"Defects found by customers bring support, emergency patches, refunds, legal risk and reputational damage, on top of the fix. That's why money spent on prevention and early appraisal pays off."],
['m',"A requirement says: \"After a server crash, the system must resume normal service within 5 minutes without losing committed transactions.\" Which ISO/IEC 25010 characteristic does this mainly address?",["Reliability","Performance efficiency","Maintainability","Portability"],0,"Recoverability and fault tolerance are sub-characteristics of reliability. It mentions time, but it's about recovering from failure, not response speed, which is the trap toward performance efficiency."],
['m',"A requirement says: \"Tax rates must be changeable by an administrator without modifying or redeploying code.\" Which ISO/IEC 25010 characteristic does this mainly target?",["Maintainability","Usability","Functional suitability","Compatibility"],0,"Ease of modification is maintainability (modifiability). It's a quality of how the system can be changed, not a new user-facing function."],
['m',"A company has standard processes defined and tailored for every project across the whole organisation, but doesn't yet manage them with statistical data. Which CMMI maturity level fits best?",["Level 3, Defined","Level 2, Managed","Level 4, Quantitatively Managed","Level 5, Optimizing"],0,"Organisation-wide standard processes is the mark of level 3. Level 2 means planning and tracking at project level only; level 4 adds statistical, quantitative control."],
['m',"What distinguishes a formal inspection from a walkthrough?",["A trained moderator leads, with prepared checklists","The author presents the work to the group","It is done informally, with no records kept","It runs the code to find any failures"],0,"In a walkthrough the author leads. A (Fagan) inspection has a trained moderator who isn't the author, defined roles, individual preparation with checklists, entry/exit criteria and logged defects. Both are static: no code runs."],
['h',"During an inspection meeting the team spots a defect and starts debating the best fix for 20 minutes. What should the moderator do?",["Log the defect and move on; fixing happens later","Let the debate finish, since fixing is the goal","Ask the author to fix it live during the meeting","Remove the defect from the record as resolved"],0,"Inspections aim to find and record as many defects as possible in limited time. Solutions are worked out by the author afterwards (rework), then checked in follow-up."],
['e',"An age field accepts 18 to 60 inclusive. Using equivalence partitioning, what is the minimum number of test cases?",["3","2","4","6"],0,"The partitions are below 18 (invalid), 18–60 (valid) and above 60 (invalid). One representative from each gives 3. The trap is forgetting the invalid partitions."],
['m',"An age field accepts 18 to 60 inclusive. Using two-value boundary value analysis, which set of values should be tested?",["17, 18, 60, 61","18, 60","18, 39, 60","17, 19, 59, 61"],0,"Two-value BVA tests each boundary and its nearest neighbour on the invalid side. 18 and 60 are the boundaries; 17 and 61 are just outside."],
['h',"A discount rule depends on three yes/no conditions: is the customer a member, is the order over Rs 5,000, and is a coupon applied? How many rules does a full decision table have before simplification?",["8","3","6","9"],0,"Each Boolean condition doubles the combinations: 2³ = 8 columns. Simplification may later merge columns with 'don't care' entries."],
['m',"With the function below, one test calls «f(5)». What coverage does it achieve?",["100% statement, 50% branch","100% statement, 100% branch","50% statement, 50% branch","100% path, 50% branch"],0,"x = 5 runs every statement (the if and y = 1). But the decision's false outcome is never taken, so only 1 of 2 branches is covered. Adding f(-1) would give 100% branch.",String.raw`
int f(int x) {
    int y = 0;
    if (x > 0)
        y = 1;
    return y;
}`],
['m',"Which statement about coverage is always true?",["100% branch coverage implies 100% statement coverage","100% statement coverage implies 100% branch coverage","100% branch coverage implies 100% path coverage","100% path coverage is practical for loops"],0,"Taking every branch outcome must execute every statement on those branches. The reverse fails (an if with no else). Path coverage is stronger still and usually infeasible when loops exist."],
['h',"What is the cyclomatic complexity of this function?",["4","3","5","2"],0,"There are three decision points: the for loop condition, the first if, and the second if. V(G) = 3 + 1 = 4, so at least 4 basis-path tests are needed.",String.raw`
int count(int[] a, int t) {
    int c = 0;
    for (int i = 0; i < a.length; i++) {
        if (a[i] == t) c++;
        if (c > 10) break;
    }
    return c;
}`],
['h',"A control-flow graph has 9 edges and 7 nodes and represents a single function. What is its cyclomatic complexity?",["4","2","3","16"],0,"V(G) = E − N + 2P = 9 − 7 + 2(1) = 4. A common slip is forgetting the +2 (getting 2) or adding E and N."],
['m',"Top-down integration testing starts with the main module, but some lower-level modules aren't ready yet. What replaces them?",["Stubs","Drivers","Mocks of the main module","Oracles"],0,"Top-down needs stubs: simplified stand-ins for called modules that aren't ready. Bottom-up needs drivers: code that calls the module under test in place of its missing callers."],
['m',"A developer fixes defect #214. The tester reruns the exact failing test case, which now passes, and then reruns the full suite for the module. What are these two activities called?",["Retesting, then regression testing","Regression testing, then retesting","Smoke testing, then sanity testing","Acceptance testing, then integration"],0,"Rerunning the failed test confirms this fix (confirmation testing / retesting). Rerunning other tests checks that the change didn't break anything else (regression)."],
['m',"Real customers use a pre-release version of an app on their own phones and networks, and report problems. What is this?",["Beta testing","Alpha testing","Smoke testing","System testing"],0,"Beta tests run at the users' own sites in real conditions. Alpha tests use real or representative users but at the developer's site, under controlled conditions."],
['h',"A team wants to know at what number of concurrent users the exam portal breaks, and whether it recovers cleanly afterwards. Which test type is this?",["Stress testing","Load testing","Endurance (soak) testing","Smoke testing"],0,"Stress testing pushes beyond normal limits to find the breaking point and check recovery. Load testing checks behaviour under the expected peak; soak testing runs for a long time to find leaks."],
['m',"The company's name is misspelt in the header of the home page, a day before a big launch. How should the defect usually be classified?",["Low severity, high priority","High severity, high priority","High severity, low priority","Low severity, low priority"],0,"Functionally nothing breaks (low severity), but it's embarrassing and visible to everyone, so the business wants it fixed now (high priority). Severity is technical impact; priority is urgency."],
['m',"A module of 15,000 lines of code had 30 defects found. What is its defect density?",["2 defects per KLOC","0.5 defects per KLOC","20 defects per KLOC","5 defects per KLOC"],0,"15,000 LOC = 15 KLOC. 30 ÷ 15 = 2 defects per KLOC. Dividing the other way (15 ÷ 30 = 0.5) is the usual slip."],
['h',"Testing and reviews found 90 defects before release; customers reported 10 more in the first six months. What is the defect removal efficiency?",["90%","10%","80%","100%"],0,"DRE = found before ÷ (before + after) = 90 ÷ (90 + 10) = 90%. The trap is 80% (90 − 10) or reporting the leakage, 10%."],
['m',"Which tests are the best candidates for automation?",["A regression suite run on every build","Exploratory testing of a new feature","Usability testing with five new users","A one-off check of a data migration"],0,"Automation pays off for repeated, stable, deterministic checks. Exploratory and usability testing depend on human judgment, and a one-off check won't repay the cost of scripting it."],
['m',"A team's analysis shows that 80% of field defects come from 3 of their 20 modules. Which quality tool is this, and what should they do?",["A Pareto analysis; focus reviews and tests on those modules","A fishbone diagram; retrain every developer equally","A control chart; stop all releases until zero defects","A traceability matrix; rewrite all 20 modules"],0,"Pareto analysis shows that a few causes account for most effects, so effort goes where most defects are. Fishbone diagrams explore causes; control charts track process stability."],
['h',"A system had a mean time between failures of 99 hours and a mean time to repair of 1 hour. What is its availability?",["99%","98%","99.9%","1%"],0,"Availability = MTBF ÷ (MTBF + MTTR) = 99 ÷ 100 = 99%."],
['m',"A manager wants to rank developers by the number of defects found in their code and use it in salary reviews. What's the main risk?",["People game the metric, hiding defects and avoiding reviews","It makes defect density harder to calculate","Reviews become too thorough and find too much","It conflicts with the ISO/IEC 25010 model"],0,"Metrics used to punish individuals get gamed: defects go unreported, reviews become less honest, and quality data becomes useless. Use metrics to improve the process, not to blame people."],
['h',"An ATM card is blocked after 3 consecutive wrong PINs. A tester has tested every valid state change. What should they add, using state transition testing?",["Invalid events, such as withdrawing while the card is blocked","More values for the PIN in the valid partition","A decision table for the three wrong attempts","A performance test of the PIN screen"],0,"State-transition testing also covers invalid transitions: events that shouldn't be allowed in a state. The system must reject them safely. Covering only valid transitions misses these."]
]});
