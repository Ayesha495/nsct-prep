NSCT.course({id:'scd', name:'Software Construction & Development', short:'SCD', section:2,
intro:String.raw`Section II, BSSE paper (about 8.3% of Part A). HEC's outline: construction fundamentals, coding standards and defensive programming, code review, version control and branching, build automation and CI, debugging, unit testing and TDD, refactoring, API and framework use, configuration management, deployment basics, and working in agile teams. Questions are practical: "what should the team do?" and "what's wrong with this code?"`,
lessons:[
['Construction fundamentals and coding standards', String.raw`
**Software construction** is the detailed creation of working software: coding, verifying it (unit tests, debugging) and integrating it. Its guiding ideas:
1. **Minimise complexity**: simple, readable code beats clever code.
2. **Anticipate change**: isolate the parts likely to change (config, external APIs) behind interfaces.
3. **Construct for verification**: write code that is easy to test (small functions, injected dependencies).
4. **Reuse**: libraries and frameworks rather than reinventing.
5. **Follow standards**: naming, formatting, language idioms, security rules.

## Readability rules that get tested
- **Meaningful names**: «daysUntilFeeDeadline», not «d», «temp» or «data». Booleans read as questions («isPaid»).
- **No magic numbers**: «if (status == 3)» → «if (status == Status.SUSPENDED)».
- **Small functions that do one thing**; avoid deep nesting (use guard clauses / early returns).
- **Comments explain why**, not what. The code already says what.
- **Consistent formatting**, enforced by tools (formatters and linters), not argued over in reviews.
- **DRY** (don't repeat yourself), and **KISS**/**YAGNI** (don't build features "for later").

## Code smells (signs that refactoring is needed)
Long method, large class, long parameter list, duplicated code, «switch» on type codes, feature envy (a method that mostly uses another class's data), shotgun surgery (one change touches many classes), dead code, primitive obsession, comments covering up unclear code.
`],
['Defensive programming and error handling', String.raw`
Assume inputs and other components can be wrong. **Validate at trust boundaries** (user input, files, network, other services).
| Tool | Use for | Don't use for |
|---|---|---|
| **Input validation + clear errors** | anything from outside (forms, APIs, files) | — |
| **Assertions** | internal invariants that "can't happen" if the code is correct; documents assumptions | **validating user input**: assertions can be **disabled** (Python «-O», Java's default without «-ea», C «NDEBUG») |
| **Exceptions** | errors the caller can handle or must know about | normal control flow |
| Error codes / result types | expected failures in some languages | being ignored silently |

## Anti-patterns to spot in AI-generated code
- **Swallowed exceptions**: «except Exception: pass» or «catch (Exception e) {}» hide failures; data is silently lost.
- Catching too broadly and continuing in a corrupted state.
- Returning «null» everywhere, so callers forget to check and hit NullPointerExceptions. Prefer empty collections, Optional, or exceptions.
- Missing edge cases: **empty list** (division by zero in an average), zero, negative values, the maximum value, Unicode, very long input, concurrent access.
- Leaking sensitive details in error messages shown to users (stack traces, SQL).

## Fail fast vs graceful degradation
Fail fast and loudly on programmer errors and corrupted state. Degrade gracefully when an optional external service is down (show cached data, queue the SMS for later).

## Code review
Peer review of changes (pull/merge requests) **before** merge. Best use of human time: **correctness, design, security, test coverage, readability**. Leave formatting and style to automated linters. Keep pull requests small; review with a checklist; be specific and respectful. Reviews spread knowledge and catch defects early (cheaper than testing).
`],
['Version control and branching', String.raw`
Version control records every change: who, what, when, why. It enables collaboration, rollback, and audit. **Git** is distributed: every clone has the full history.

## Core concepts
| Command / idea | Meaning |
|---|---|
| commit | a snapshot with a message, identified by a hash |
| branch | a movable pointer to a line of commits |
| merge | combine branches; may create a merge commit |
| **merge conflict** | both branches changed **the same lines** (or one deleted what the other edited); a human must decide |
| rebase | replay your commits onto another base for a linear history. **Never rebase commits already pushed to a shared branch**: it rewrites history others have built on |
| revert | a new commit that undoes an earlier one (safe for shared history) |
| reset | move the branch pointer (rewrites local history) |
| tag | a named marker for a release («v2.4.1») |
| pull/merge request | proposes merging a branch, with review and CI checks |
| «git bisect» | **binary search through history** to find the commit that introduced a bug |

## Branching strategies
| Strategy | How | Fits |
|---|---|---|
| **Trunk-based** | everyone integrates into main at least daily, using short-lived branches and **feature flags** for unfinished work | continuous delivery, many deploys per day |
| Feature branches | one branch per feature, merged by PR | most teams |
| GitFlow | long-lived «develop», «release», «hotfix» branches | scheduled releases; heavier process |
Long-lived branches cause painful "merge hell". Integrate often.

## Semantic versioning: MAJOR.MINOR.PATCH
- **MAJOR**: backward-**incompatible** API change (2.4.1 → **3.0.0**).
- **MINOR**: new backward-compatible functionality (2.4.1 → 2.5.0).
- **PATCH**: backward-compatible bug fix (2.4.1 → 2.4.2).
`],
['Build automation, CI and deployment', String.raw`
## Build automation
Scripts or tools compile, resolve dependencies, run tests and package an artefact (Maven/Gradle, npm, Make, pip). The build must be **repeatable**: the same source gives the same result on any machine.
- **Pin dependency versions** with a **lockfile**. "Works on my machine" failures often come from a library auto-updating to a new major version on the CI server.
- Containers package the app with its runtime for consistent environments.

## Continuous Integration (CI)
On **every push/PR**: build automatically → run the automated tests (unit first, because they're fast) → static analysis/lint → report. **A broken build is fixed immediately** (top priority). Integrate small changes frequently.

## Continuous Delivery vs Continuous Deployment
- **Continuous Delivery**: every change that passes the pipeline is **deployable**; release to production is a **manual decision** (a button).
- **Continuous Deployment**: every passing change is **automatically released** to production.

## Configuration management in construction
Build **one artefact** and promote the *same* artefact through dev → staging → production. Environment differences (DB URL, API keys) come from **external configuration** (environment variables, a config service, a secret store), never from code changes or separate builds.

## Deployment strategies
| Strategy | How | Benefit |
|---|---|---|
| **Blue-green** | two identical environments; switch traffic from blue (old) to green (new) | **zero downtime, instant rollback** (switch back) |
| **Canary** | release to a small share of users (5%), watch metrics, then expand | limits the blast radius of a bad release |
| Rolling | replace instances gradually | no extra full environment needed |
| Feature flags | deploy code switched off, enable it later | separates deploying from releasing |
Always have a rollback plan, health checks, and monitoring/logging after deployment.
`],
['Debugging, unit testing and TDD', String.raw`
## Systematic debugging
1. **Reproduce** the bug reliably (first, always).
2. **Isolate/localise**: simplify the input, binary-search the code or history («git bisect» over 200 commits takes ~8 test runs, since 2^8 = 256), and use a debugger (breakpoints, watches, step over/into) and logs.
3. Form a hypothesis → test it → **fix the root cause**, not the symptom.
4. **Add a regression test** that fails without the fix.
5. Check for the same bug elsewhere.

## Unit testing
A unit test checks one small unit (a function or class) **in isolation**: fast, deterministic, independent, repeatable. Structure: **Arrange – Act – Assert**.
Isolate dependencies with **test doubles**:
| Double | What it does |
|---|---|
| Dummy | passed but never used |
| **Stub** | returns **canned answers** («getRate() → 280») |
| Fake | a working lightweight version (an in-memory DB) |
| **Mock** | pre-programmed expectations: **verifies interactions** ("sendEmail was called exactly once") |
| Spy | records calls for later checks |
A "unit" test that calls the real payment gateway or the real database is slow, flaky and unsafe → replace the dependency with a double.

## Test-driven development (TDD): red → green → refactor
1. **Red**: write a small test for the next behaviour; it fails.
2. **Green**: write the **minimum** code to make it pass.
3. **Refactor**: clean up the code and tests while staying green.
Benefits: testable design, a regression suite, executable documentation.

## The test pyramid
**Many** fast unit tests at the base, fewer integration tests, **few** slow end-to-end UI tests at the top. A suite of 400 UI tests and 20 unit tests (the "ice-cream cone") is slow and flaky.

## Flaky tests
They pass and fail without any code change, usually due to timing, ordering, shared state or external services. Fix the cause (inject a fixed clock, wait for conditions rather than sleeping, isolate state). **Don't just add automatic retries**: that hides real race conditions.
`],
['Refactoring, APIs and teamwork', String.raw`
## Refactoring
Changing internal structure **without changing external behaviour**, in small, safe steps, with tests run after each step. Legacy code without tests: first write **characterisation tests** that pin down the current behaviour, then refactor.
| Smell | Refactoring |
|---|---|
| Long method | **Extract Method** |
| Duplicated code | Extract Method / Pull Up Method |
| Long parameter list (street, city, postcode, province, country passed in 6 places) | **Introduce Parameter Object** («Address») |
| «switch» on a type code | **Replace Conditional with Polymorphism** |
| Unclear names | Rename |
| Magic numbers | Replace with a named constant |
| Feature envy | Move Method |

## Using APIs and frameworks
- **Library vs framework**: *you* call a library; a framework **calls your code** (inversion of control, "don't call us, we'll call you").
- **REST**: resources identified by URLs, HTTP methods, stateless requests, JSON.
  - **Idempotent** methods (repeating them has the same effect as doing it once): GET, PUT (replace the full resource), DELETE. **POST is not idempotent**; neither is a PATCH like "add Rs 500". Only idempotent requests are safe to **retry blindly** after a timeout. Otherwise use idempotency keys.
  - Respect rate limits, handle timeouts and retries with backoff, never trust the response blindly.
- **API versioning**: a breaking change to a public API → publish **/v2**, keep /v1 running with a deprecation period.
- Read the documentation and licence; pin versions; wrap third-party APIs behind your own interface (an adapter) so you can swap them out.

## Working in agile teams
Small increments, daily integration, collective code ownership, a shared Definition of Done (code reviewed, tests passing, documented), pair programming for hard problems and onboarding, and continuous improvement through retrospectives.
`],
['Traps checklist', String.raw`
1. Assertions are **not** input validation (they can be disabled).
2. Swallowed exceptions and missing empty-input checks are the most common planted bugs.
3. Merge conflicts happen when **the same lines** change on both sides.
4. Don't rebase shared, pushed history; use revert for shared commits.
5. SemVer: breaking change → MAJOR.
6. Delivery = deployable with a manual release; Deployment = automatic release.
7. Same artefact everywhere; configuration in the environment.
8. Blue-green = instant switch-back; canary = small share of users first.
9. Debugging starts with **reproduce**; ends with a **regression test**.
10. Stub = canned data; mock = verify interactions.
11. TDD: after red, write the **minimum** code.
12. Pyramid: mostly unit tests. Fix flaky tests; don't retry them.
13. Refactoring doesn't change behaviour and needs tests first.
14. Only idempotent requests (GET/PUT/DELETE) are safe to retry blindly.
`]
],
qs:[
['e',"A code reviewer sees «if (status == 3) blockAccount();». What is the best improvement?",["Replace 3 with a named constant or enum","Add a comment saying that 3 means blocked","Change the test to status >= 3 for safety","Move the line into a separate helper file"],0,"A named constant (e.g. «Status.SUSPENDED») makes the code self-explanatory and keeps the value in one place. A comment can drift out of date, and '>= 3' changes the behaviour."],
['m',"A web form's 'amount' field needs validating before a payment is processed. Which approach is correct?",["Explicit validation returning a clear error","An assertion that amount is greater than 0","Trusting the client-side JavaScript check","Catching any exception and logging it later"],0,"User input crosses a trust boundary, so validate it explicitly on the server and report the problem. Assertions can be disabled in production, client-side checks can be bypassed, and catching and logging lets bad data through."],
['h',"An AI assistant wrote this payment code. What is the most important concern?",["Asserts vanish when Python runs with -O","assert is slower than an if statement","The message should be a custom exception class","Floats can't be compared with > in Python"],0,"Running Python with the -O flag strips assert statements, so negative amounts would go straight through. Validate with «if amount <= 0: raise ValueError(...)». The other options are minor or wrong.",String.raw`
def charge(account, amount):
    assert amount > 0, "amount must be positive"
    account.balance -= amount
    ledger.record(account.id, -amount)`],
['e',"What is the main problem with this code?",["Failures disappear silently, losing data","It should catch ValueError instead of Exception here","pass should be replaced with continue","It makes the program slower on success"],0,"A bare «except Exception: pass» swallows every error: the record is never saved, and nobody is told. Handle specific exceptions, log them, and either retry or surface the failure.",String.raw`
try:
    save_to_database(record)
except Exception:
    pass`],
['e',"When does Git report a merge conflict?",["Both branches changed the same lines differently","Both branches added new files to the repo","The branches have diverged, with new commits on each side","The branches were created on different days"],0,"Git merges non-overlapping changes automatically. It stops only when the same region was edited differently, or edited on one side and deleted on the other, and a person must decide."],
['m',"A developer rebases a feature branch that teammates have already pulled and are building on, then force-pushes it. What's the problem?",["It rewrites shared history, which breaks teammates' work","Rebase deletes all commits on the branch for good","Git refuses to rebase any branch that has already been pushed","It merges the branch into main without a review"],0,"Rebasing creates new commits with new hashes. Teammates' clones still have the old ones, which causes confusing duplicates and conflicts. Rebase only your private, unpushed commits; use merge or revert on shared branches."],
['m',"A team deploys to production many times a day. Work lives on branches for less than a day, and unfinished features are hidden behind flags. Which branching strategy is this?",["Trunk-based development","GitFlow with release branches","Long-lived feature branches","Forking workflow per developer"],0,"Integrating into the main line at least daily, with feature flags for incomplete work, is trunk-based development, which suits continuous delivery. GitFlow's long-lived branches suit scheduled releases."],
['e',"A library at version 2.4.1 removes a public function that clients use. Under semantic versioning, what is the next version?",["3.0.0","2.5.0","2.4.2","2.5.1"],0,"Removing or changing public API behaviour breaks backward compatibility, so it needs a MAJOR bump. MINOR is for compatible new features; PATCH is for compatible bug fixes."],
['e',"In a CI setup, what should happen automatically on every push?",["Build the code and run the automated tests","Deploy straight to production servers","Email the whole team the full diff","Create a new release tag on main"],0,"CI's core loop is integrate → build → test → give feedback fast. Deploying every push to production is continuous *deployment*, which also requires a passing pipeline first."],
['m',"What is the difference between Continuous Delivery and Continuous Deployment?",["Delivery keeps releases deployable; Deployment ships each one","Delivery is for mobile apps; Deployment is for web apps","Delivery skips the automated tests; Deployment always requires them","They are two names for exactly the same practice"],0,"In both, every passing change is production-ready. With Delivery a human decides when to release; with Deployment every passing change goes live automatically."],
['m',"The build passes on a developer's laptop but fails on the CI server, because a library silently updated to a new major version there. What is the right fix?",["Pin dependency versions with a committed lockfile","Upgrade the developer's laptop to the same new major version","Ask everyone to install the newest version","Build releases only on the developer's laptop"],0,"Builds must be reproducible: lock exact dependency versions so every machine resolves the same ones. Disabling tests or building on one laptop hides the problem instead of fixing it."],
['m',"The database URL and API keys differ between staging and production. What is the recommended approach?",["One artefact, configured via environment variables","A separate build per environment, with its values hard-coded","An if/else on the hostname inside the code","Edit the code by hand before each deploy"],0,"Build once and promote the same tested artefact everywhere, with environment-specific settings supplied from outside the code. Rebuilding or editing for each environment means production runs code that was never tested."],
['m',"A bank needs releases with zero downtime and the ability to undo a bad release instantly by switching traffic between two identical production environments. Which strategy is this?",["Blue-green deployment","Canary release","Rolling update","Big-bang deployment"],0,"Blue-green keeps the old (blue) environment intact while traffic moves to the new (green) one. Rolling back is just switching traffic back. A canary sends a small percentage of users first, which is a different goal."],
['m',"A bug appeared somewhere in the last 200 commits, and there's an automated test that detects it. What is the fastest way to find the commit responsible?",["git bisect, about 8 test runs","Read all 200 diffs carefully","Revert the last commit and hope","Add print statements to every file"],0,"git bisect binary-searches the history: 2^8 = 256 ≥ 200, so about 8 runs find the guilty commit. It can even run the test automatically at each step."],
['e',"A user reports an intermittent crash. What should a developer do first?",["Find a way to reproduce it reliably","Rewrite the module that seems most likely","Add a try/catch around the whole program","Close the report, since it's intermittent"],0,"Without reproduction you can't confirm the cause or verify the fix. Rewriting or blanket try/catch only hides the symptom."],
['m',"A 'unit test' for OrderService charges a real card through the live payment gateway every time it runs. What should change?",["Replace the gateway with a test double","Run that test only on weekends","Use a smaller amount, such as Rs 1","Move it into the production code"],0,"Unit tests must be isolated, fast, deterministic and safe. A stub or mock of the gateway interface allows that. Real external calls belong in a small number of controlled integration tests, never against live payments."],
['h',"A test must check that «sendEmail()» is called exactly once when an order is placed. Which test double is designed for this?",["A mock that verifies the interaction","A stub that returns canned data","A fake in-memory database","A dummy object that is never used"],0,"Mocks check how they were called (which method, how often, with which arguments). Stubs only supply canned answers and don't verify anything; fakes are lightweight working implementations."],
['e',"In TDD, what do you do immediately after writing a test that fails?",["Write the minimum code to make it pass","Refactor the existing code thoroughly","Write all the remaining tests first","Delete the test and write the code instead"],0,"Red → green → refactor. Make it pass as simply as possible, then refactor while the tests stay green. Refactoring while red means changing code with no safety net."],
['m',"A team has 400 slow end-to-end UI tests and only 20 unit tests. CI takes two hours and fails randomly. What should they do?",["Add unit tests and trim E2E tests to key flows","Add 200 more UI tests to cover the edge cases","Run the UI tests only once before each release","Delete every test, since they block delivery"],0,"The test pyramid puts most checks in fast, reliable unit tests, with a few end-to-end tests for critical journeys. Their 'ice-cream cone' gives slow, flaky feedback."],
['h',"A test fails about 1 run in 10 because it reads the current time and sleeps for 2 seconds waiting for a background job. What is the best fix?",["Inject a fixed clock and wait for the job's completion","Add automatic retries so each failure is retried three times","Increase the sleep from 2 seconds to 10 seconds","Mark the test as skipped in CI for now"],0,"Remove the non-determinism: control time with an injected clock, and wait on a real completion signal. Retries and longer sleeps hide the problem (and can mask a real race condition); skipping it removes the protection."],
['m',"You must refactor a messy 800-line legacy module that has no tests. What should you do first?",["Write characterisation tests that pin current behaviour","Rewrite it from scratch in one big change","Refactor in small steps, then test it manually at the end","Add comments to every line before changing it"],0,"Refactoring must preserve behaviour, and you can only prove that with tests. Characterisation tests record what the code does now, even if that's odd, so each small refactoring step can be checked."],
['m',"The parameters (street, city, postcode, province, country) are passed together to 6 different functions. Which refactoring fits?",["Introduce Parameter Object (Address)","Replace Conditional with Polymorphism","Inline the functions into their callers","Rename every parameter to be shorter"],0,"Data that always travels together should become one object. This shortens the signatures and gives address logic a home. Polymorphism replaces type switches, which isn't the smell here."],
['m',"What is the best use of human reviewers' time in code review?",["Logic, design, security and missing tests","Spacing, brace placement and line length","Checking that each commit compiles locally","Rewriting the author's code in their own style"],0,"Formatting should be enforced automatically by linters and formatters, and compiling is CI's job. Humans add the most value on correctness, design, security and test coverage."],
['m',"An AI assistant wrote this function. Which input breaks it?",["An empty list causes division by zero","Integer marks are truncated by the division","total should start at 1, not at 0","for-loops can't iterate over Python lists"],0,"«len([])» is 0, so «total / 0» raises ZeroDivisionError. Decide what an empty input should mean (return 0? raise a clear error?) and handle it. In Python 3, «/» is true division, so there's no truncation.",String.raw`
def average(marks):
    total = 0
    for m in marks:
        total += m
    return total / len(marks)`],
['h',"A mobile app times out waiting for a server response and retries automatically. Which request is safe to retry without any extra protection?",["PUT /students/42 with the full student record","POST /payments to charge the student's card","POST /orders to create a new fee order","PATCH /wallet that adds Rs 500 to the balance"],0,"PUT replaces the resource with the same full state, so sending it twice has the same effect as once (idempotent). POSTs and an 'add 500' PATCH could double-charge or double-credit. Those need idempotency keys."],
['m',"You must make a breaking change to a public REST API that many partner apps use. What's the right approach?",["Publish /v2 and keep /v1 for a deprecation period","Change /v1 in place and email all partners a week in advance","Change it quietly; clients should handle errors","Shut down /v1 the same day /v2 launches"],0,"Versioning lets existing clients keep working while they migrate. Changing the existing version in place breaks everyone at once."],
['m',"How does a framework differ from a library?",["A framework calls your code (inversion of control)","A library calls your code; a framework doesn't","Frameworks are always free; libraries are paid","Libraries can be used only in compiled languages"],0,"With a library, your code is in charge and calls it. With a framework, the framework controls the flow and calls your code at defined points ('don't call us, we'll call you')."],
['e',"Which variable name is best for the number of days left before the fee deadline?",["daysUntilFeeDeadline","d","temp","data"],0,"Names should reveal intent without needing a comment. Single letters and generic words like temp or data force every reader to work out the meaning again."],
['m',"A new feature is half-built, but the team ships to production daily from main. How can the incomplete code be merged safely?",["Merge it behind a feature flag that's off","Keep it on a long-lived branch until it's fully complete","Comment out the code before merging it","Merge it and ask users not to click it"],0,"Feature flags separate deploying from releasing: the code is integrated and tested continuously but stays invisible until the flag is switched on. Long-lived branches lead to painful merges."]
]});
