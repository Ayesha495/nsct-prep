NSCT.course({id:'sre', name:'Software Requirement Engineering', short:'SRE', section:2,
intro:String.raw`Section II, BSSE paper (about 8.3% of Part A). HEC's outline: the RE process, stakeholders, elicitation techniques, functional and non-functional requirements, analysis, negotiation and prioritisation, modelling (use cases, user stories, UML), specification (SRS), validation, traceability, and requirements management and change control, in both plan-driven and agile settings. Questions are mostly scenarios: "which technique fits?", "what's wrong with this requirement?"`,
lessons:[
['The RE process and stakeholders', String.raw`
**Requirements engineering** turns vague needs into a precise, agreed, testable description of what the system must do. Core activities (iterative, not one-off):
1. **Elicitation**: discover needs from stakeholders and sources.
2. **Analysis**: classify, find conflicts and gaps, model, prioritise, negotiate.
3. **Specification**: document them (SRS, user stories, models).
4. **Validation**: check they're the **right** requirements (reviews, prototypes, acceptance criteria).
5. **Management**: baselines, change control, traceability, versioning.
A **feasibility study** (technical, economic, operational, schedule, legal) often comes first.

## Stakeholders
Anyone who affects or is affected by the system: end users, customers/sponsors (who pay), managers, operators/admins, regulators, developers, testers, support, and people indirectly affected (e.g. citizens receiving alerts). Missing a stakeholder = missing requirements, often discovered late and expensively.
Stakeholders **conflict** (finance wants low cost, users want features, security wants strict controls). RE's job is to surface and **negotiate** these, not to pick a side silently.

## Requirement levels
- **Business requirements**: why the organisation wants it ("reduce fee-collection time by 50%").
- **User requirements**: what users need to do (often use cases/stories), in user language.
- **System/software requirements**: detailed, technical, testable statements for developers.

## Why RE matters
Most project failures trace back to poor requirements (incomplete, changing, misunderstood). A requirement defect found in production costs far more than one found in a review.
`],
['Elicitation techniques', String.raw`
| Technique | Best when | Watch out |
|---|---|---|
| **Interviews** (structured/unstructured) | getting detail and opinions from key individuals | people describe what they *think* they do; leading questions |
| **Questionnaires/surveys** | many (hundreds of) geographically spread users, quantitative opinions | can't follow up; low depth |
| **Workshops / JAD** | many stakeholders must agree quickly, resolve conflicts together | need a skilled facilitator; loud voices dominate |
| **Observation / ethnography** | **tacit knowledge**: routines users can't articulate or take for granted | time-consuming; people act differently when watched (Hawthorne effect) |
| **Prototyping** (paper, wireframes, mock-ups) | users can't describe what they want but can react to something concrete; UI requirements | users may think the prototype is nearly finished; throwaway vs evolutionary |
| **Document analysis** | existing systems, regulations, forms, laws | documents may be outdated |
| Brainstorming | generating many ideas quickly | ideas need filtering later |
| Scenarios / storyboards | exploring concrete sequences of use | — |
| Focus groups | reactions from representative users | groupthink |
**Tacit knowledge** (what experts do without realising) is the classic reason to choose **observation**: "the clerks always check the stamp first" never comes up in interviews.
`],
['Functional and non-functional requirements', String.raw`
- **Functional requirement (FR)**: a behaviour or service the system must provide. "The system shall allow a student to download a fee challan as PDF."
- **Non-functional requirement (NFR) / quality attribute**: **how well** or under what constraints. Performance, security, reliability, availability, usability, maintainability, portability, scalability, plus **constraints** (must use PostgreSQL, must comply with a data-protection law, must run on Android 10+).
Trap: "Only logged-in admins can delete records" is usually classified as a **security NFR** (access control), but "the system shall let admins delete records" is an FR. Read what the sentence is really about.

## Writing good requirements (IEEE 830 / ISO/IEC/IEEE 29148 qualities)
**Correct, unambiguous, complete, consistent, verifiable (testable), feasible, necessary, traceable, prioritised, modifiable**, and implementation-free where possible (say *what*, not *how*).
| Bad | Problem | Better |
|---|---|---|
| "The system shall be fast." | not verifiable | "95% of search results shall display within 2 s with 500 concurrent users." |
| "The UI shall be user-friendly." | vague | "A first-time user shall complete registration in under 3 minutes without help, in 9 of 10 trials." |
| "The system shall support many users." | ambiguous | "…support 10,000 concurrent users." |
| "The report shall be sent by email and/or SMS." | ambiguous "and/or" | state exactly which, and when |
| "The system shall use a MySQL stored procedure to compute fees." | design, not requirement | state the fee rule; leave the how to design |
**Words to avoid**: fast, user-friendly, easy, flexible, robust, efficient, approximately, etc., and/or, as appropriate, should (when you mean **shall**).
One requirement per statement; give it a unique ID.

## Measuring NFRs
Turn quality words into **metrics**: response time, throughput, availability % (99.9% ≈ 8.8 h downtime per year), MTBF, time to learn, number of errors per task, time to restore.
`],
['Analysis, prioritisation and negotiation', String.raw`
## Analysis
Look for: **conflicts** (two requirements that can't both hold), **ambiguity**, **gaps** (missing error cases, missing stakeholders), duplicates, infeasible demands. Modelling (use cases, data models, state diagrams) exposes gaps.

## Prioritisation
| Technique | How |
|---|---|
| **MoSCoW** | **Must** have (release fails without it), **Should** have (important, not vital), **Could** have (nice if time allows), **Won't** have **this time** (agreed out of scope for now, not rejected forever) |
| Kano model | **basic** (expected; absence causes dissatisfaction, presence goes unnoticed), **performance** (more is better, linear), **excitement/delighters** (unexpected; presence delights, absence isn't missed) |
| 100-point (cumulative voting) | stakeholders split 100 points among requirements |
| Value vs cost (vs risk) | rank by value ÷ cost; consider risk |
| Pairwise comparison / AHP | compare two at a time |

## Negotiation
When stakeholders conflict: make the conflict explicit, bring the parties together, find the underlying goal (interests, not positions), explore options (phasing, alternative designs, compromise levels such as "90% within 2 s"), and record the decision and its rationale. The analyst facilitates; the **decision belongs to the stakeholders** with authority (e.g. the product owner or sponsor).
`],
['Modelling: use cases, user stories, UML', String.raw`
## Use cases
A use case describes how an **actor** (a role outside the system: a person, another system, a timer) achieves a **goal** with the system. Template: name, actor(s), preconditions, **main success scenario**, **alternative/exception flows**, postconditions.
In use-case diagrams:
- **«include»**: the base use case **always** uses the included one (common steps factored out: "Pay Fee" includes "Authenticate"). Arrow from base → included.
- **«extend»**: the extending use case **optionally** adds behaviour to the base at an extension point, under a condition ("Apply Scholarship Discount" extends "Pay Fee"). Arrow from extension → base.
- **Generalisation**: a specialised actor or use case inherits from a general one.
- The **system boundary** box: actors are **outside** it. A database used internally is not normally an actor; an external payment gateway is.

## User stories (agile)
"**As a** <role>, **I want** <capability>, **so that** <benefit>." Plus **acceptance criteria**, often in Given/When/Then (Gherkin):
«Given a student with unpaid fees, When the due date passes, Then a late fee of Rs 500 is added and an SMS is sent.»
**INVEST**: Independent, Negotiable, **Valuable**, Estimable, **Small**, **Testable**.
- An **epic** is a story too big for one sprint → split it (by workflow step, by business rule, by data variation, happy path first).
- "As a developer, I want to migrate to PostgreSQL" has no user value → reframe it around the value it delivers, or treat it as a technical task.
The 3 Cs: **Card** (the story), **Conversation** (details discussed), **Confirmation** (acceptance tests).

## Other models
Activity diagrams (workflows, business processes, with swimlanes for who does what), state machine diagrams (object life cycles: an application is Submitted → Under Review → Approved/Rejected), sequence diagrams (interactions over time), class/domain models and ERDs (concepts and relationships), context diagrams / DFD level 0 (system as one process with external entities, showing scope).
`],
['Specification, validation and management', String.raw`
## The SRS (Software Requirements Specification)
IEEE 830 (superseded by ISO/IEC/IEEE 29148) structure: **introduction** (purpose, scope, definitions, references, overview), **overall description** (product perspective, functions, user characteristics, constraints, **assumptions and dependencies**), **specific requirements** (functional, external interfaces, performance, design constraints, quality attributes), appendices.
The SRS says **what**, not how. It is the basis for design, testing, contracts and change control.

## Requirements validation
Is this the **right** set of requirements? Techniques: **requirements reviews/inspections** with stakeholders (checklists for ambiguity, completeness, consistency, testability), **prototyping**, **writing test cases/acceptance criteria early** (a requirement you can't write a test for isn't verifiable), model validation, walkthroughs with users.

## Traceability
Link each requirement **backward** to its source (stakeholder, regulation, business goal) and **forward** to design, code and **test cases**. A **Requirements Traceability Matrix (RTM)** shows these links.
Uses: **impact analysis** (if REQ-12 changes, which design, code and tests are affected?), **coverage** (every requirement has a test; a requirement with no test is untested), finding **gold-plating** (code or tests with no requirement behind them), compliance audits.

## Change management
Requirements change (that's normal); uncontrolled change is **scope creep**.
1. Agree a **baseline** (approved, versioned set).
2. A change request is submitted (what, why, who).
3. **Impact analysis** (cost, schedule, risk, affected artefacts via traceability).
4. A **Change Control Board (CCB)** or product owner approves, rejects or defers.
5. Update the documents, RTM and plan; communicate.
A developer quietly adding an "easy" request from a user in the corridor bypasses all of this.

## RE in agile
Requirements live in a **product backlog** owned by the **product owner**, who continuously prioritises it. Detail is added **just in time** (backlog refinement); changes are welcomed but go through the backlog, not mid-sprint. The **Definition of Ready** says when a story is clear enough to plan (has acceptance criteria, is estimated, is small enough). Lighter documentation, frequent validation through **working increments and sprint reviews**.
`],
['Traps checklist', String.raw`
1. Tacit knowledge → **observation**; many spread-out users → **questionnaire**; agreement among many → **workshop/JAD**; "I'll know it when I see it" → **prototype**.
2. "Fast", "user-friendly", "robust", "and/or", "etc." → not verifiable. Rewrite with numbers.
3. A requirement that names a technology/implementation without a real constraint is a design decision.
4. **Won't** in MoSCoW = not this release, not "never".
5. Kano: basic features don't delight when present but anger when missing.
6. «include» = always (base → included); «extend» = optional, conditional (extension → base).
7. Actors are **outside** the system; internal components aren't actors.
8. INVEST: Valuable and Testable are the commonly broken ones.
9. Traceability → impact analysis and coverage. A requirement with no test case = a gap.
10. Validation = right requirements; verification = requirements met by the product.
11. Changes go through a baseline + impact analysis + approval, never via a quiet favour.
12. Agile: product owner prioritises the backlog; don't change a sprint's scope casually.
`]
],
qs:[
['e',"Experienced land-records clerks follow many unwritten routines that they no longer notice. Which elicitation technique is best for uncovering these?",["Observation in their workplace","A detailed questionnaire","A short structured interview","A brainstorming session"],0,"Tacit knowledge is what people do without thinking to mention it. Watching them work (observation/ethnography) reveals it; interviews and questionnaires only capture what people think to say."],
['e',"Requirements must be gathered from 3,000 teachers in schools across the country, mainly to measure how common certain problems are. Which technique fits best?",["A questionnaire or online survey","One-to-one interviews with each","Observation in every classroom","A single workshop with all of them"],0,"Large, geographically spread groups and quantitative opinions point to questionnaires. Interviews, observation and workshops don't scale to 3,000 people."],
['m',"Hospital managers say: \"We can't describe the dashboard we want, but we'll know it when we see it.\" Which approach helps most?",["Build quick UI prototypes and get feedback","Ask them to write a detailed SRS listing every chart they need","Send a questionnaire about chart colours","Develop the full system, then ask"],0,"When users struggle to state needs but can react to something concrete, prototyping (paper sketches, wireframes, clickable mock-ups) draws out the real requirements cheaply."],
['m',"Finance, operations and IT disagree about how a new billing process should work, and a decision is needed within a week. Which technique fits best?",["A facilitated joint workshop (JAD)","Separate interviews over several months","Reading their existing policy documents","Observing each department independently"],0,"Workshops bring the conflicting stakeholders together under a facilitator to resolve differences and agree quickly. Separate interviews take longer and don't settle conflicts."],
['e',"Which is a non-functional requirement?",["95% of searches shall return results within 2 s","Users shall be able to search all patient records by CNIC number","The system shall email a receipt after payment","Admins shall be able to export reports to PDF"],0,"Response-time limits describe how well the system performs (performance efficiency), a quality attribute. The others describe services or behaviours the system provides (functional)."],
['m',"What is the main problem with the requirement \"The system shall be fast and user-friendly\"?",["It can't be verified: no measurable criteria","It describes a function rather than a quality","It is a design decision, not a requirement","It contains two requirements that conflict"],0,"'Fast' and 'user-friendly' have no measurable meaning, so no test can prove them true or false. Rewrite with metrics, e.g. response time under a stated load, and task completion time for new users. (It also bundles two requirements, but that's the lesser problem.)"],
['m',"Which requirement is best written?",["A new user shall register in under 3 min in 9 of 10 trials","The registration form shall be simple and quick for every new user","Registration should be quick and/or simple to use","The system shall use React for the registration form"],0,"It's measurable and testable. The others use vague words ('easy', 'quick'), ambiguous 'and/or' and 'should', or prescribe an implementation instead of a need."],
['h',"An SRS contains: \"The system shall calculate late fees using a stored procedure in MySQL.\" There is no technical constraint requiring MySQL. What's the best comment?",["It specifies design; state the fee rule instead","It's a non-functional requirement for security","It's acceptable, because it is specific, precise and verifiable","It should say 'should' instead of 'shall'"],0,"Requirements state what the system must do (the late-fee rule), not how. Naming a stored procedure limits the designers without reason. Only a real constraint (e.g. a mandated database) belongs in the SRS as a design constraint."],
['m',"In MoSCoW prioritisation, what does a 'Won't have' item mean?",["Agreed out of scope for this release","Rejected permanently by the stakeholders","Optional work to do if time remains","Must be done but carries a high risk"],0,"'Won't have (this time)' records an agreement that it's not in this release. It may come back later. 'Could have' is the optional-if-time category."],
['h',"Users never mention that an online banking app must keep their balance accurate, but they'd be furious if it didn't. In the Kano model, what kind of requirement is this?",["A basic (must-be) requirement","An excitement (delighter) requirement","A performance (linear) requirement","An indifferent requirement"],0,"Basic requirements are taken for granted: their presence doesn't raise satisfaction, but their absence causes strong dissatisfaction. That's also why they're often never stated and must be elicited deliberately."],
['m',"Every way of paying fees requires the student to log in first. In a use-case diagram, how should the relationship between 'Pay Fee' and 'Log In' be shown?",["Pay Fee «include» Log In","Log In «extend» Pay Fee","Pay Fee «extend» Log In","A generalisation from Log In to Pay Fee"],0,"«include» is for behaviour the base use case always performs. The arrow goes from the base (Pay Fee) to the included use case (Log In)."],
['h',"Some students qualify for a scholarship discount when paying fees; others don't. How is 'Apply Scholarship Discount' related to 'Pay Fee'?",["It «extend»s Pay Fee, under a condition","Pay Fee «include»s it every time","It generalises Pay Fee as a parent","It is an actor that uses Pay Fee"],0,"«extend» adds optional behaviour at an extension point when a condition holds. The arrow goes from the extending use case to the base. «include» would wrongly mean every payment applies a discount."],
['m',"A fee system stores data in its own PostgreSQL database and charges cards through an external bank gateway. Which should be modelled as an actor in its use-case diagram?",["The external bank payment gateway","The internal PostgreSQL database","The system's own login module","The fee calculation class"],0,"Actors are roles outside the system boundary that interact with it. The bank gateway is external; the database, modules and classes are internal parts of the system."],
['m',"Which user story best follows INVEST?",["As a student, I want an SMS when my fee is due so I can pay on time","As a developer, I want to refactor the database layer so the code is cleaner","As a user, I want the whole new university portal","As an admin, I want the system to be good"],0,"It's valuable to a real user, small and testable. The developer story has no user value as written, the portal is an epic (too big), and 'good' can't be tested or estimated."],
['m',"Which acceptance criterion is most useful for the story \"As a student, I want to be charged a late fee so rules are applied fairly\"?",["Given unpaid fees, when the due date passes, then add Rs 500","The late fee feature should work correctly in all cases and for all students","Late fees must be calculated quickly and reliably","Test the late fee thoroughly before every release"],0,"Given/When/Then states a concrete, testable condition and expected outcome. The others are vague ('correctly', 'quickly') or describe testing activity rather than criteria."],
['h',"A story's estimate is 40 points, larger than a whole sprint. What should the team do?",["Split it into smaller stories that each deliver value","Assign it to the fastest developer in the team","Split it into separate design, coding and testing stories for the sprint","Extend the sprint until the story is finished"],0,"Large stories (epics) are split vertically into thin, valuable slices (by workflow step, business rule or data variation). Splitting by activity (design/code/test) produces pieces that deliver no value on their own."],
['m',"What is a requirements traceability matrix mainly used for?",["Impact analysis and checking test coverage","Estimating each developer's productivity","Recording meeting minutes with stakeholders","Defining the system's database schema"],0,"The RTM links requirements to their sources, design, code and tests. When a requirement changes you can see what's affected, and you can spot requirements with no tests."],
['h',"The RTM shows requirement REQ-37 has no linked test case, and test TC-88 has no linked requirement. What do these suggest?",["REQ-37 is untested; TC-88 may test unrequested work","Both are fine as long as the code compiles","REQ-37 should be deleted; TC-88 is a regression test","Both indicate the RTM itself must be redrawn"],0,"A requirement with no test is a coverage gap. A test (or code) with no requirement suggests gold-plating or a missing requirement, and both need investigating."],
['m',"Which activity is requirements validation?",["Stakeholders review the SRS against their needs","Testers run system tests against the SRS","Developers compile the code with no warnings","The CCB approves a change to the baseline"],0,"Requirements validation checks that the documented requirements are the right ones (correct, complete, what stakeholders really need) before building. System testing verifies that the product meets them."],
['e',"A user asks a developer in the corridor to add an \"easy\" export button. The developer adds it quietly the same day. What process was skipped?",["Change control with impact analysis","Requirements elicitation by interview","Unit testing of the new export code","Stakeholder identification at the start"],0,"Changes to a baselined scope should go through a change request, impact analysis and approval. Quiet additions cause scope creep, untested features and broken traceability, even if each one is 'easy'."],
['h',"After the requirements baseline is approved, a regulator issues a new rule that affects 12 requirements. What should happen first?",["Raise a change request and analyse its impact","Update the code directly to the new rule","Freeze the baseline and ignore the rule","Restart elicitation from scratch with everyone"],0,"Legal changes must be handled, but through change control: record the request, use traceability to find affected design, code and tests, estimate the cost and schedule, then get a decision from the CCB or product owner."],
['m',"In Scrum, who decides the order of items in the product backlog?",["The product owner","The Scrum Master","The development team","The main client's CEO"],0,"The product owner is accountable for ordering the backlog to maximise value, listening to stakeholders. The Scrum Master facilitates; developers estimate and choose how to build."],
['m',"In the middle of a sprint, a stakeholder asks the team to add a new feature immediately. What's the usual agile response?",["Add it to the backlog for the product owner to prioritise","Add it to the current sprint right away","Pause the sprint, add the feature, then resume the sprint plan","Extend the sprint to fit the new feature in"],0,"Agile welcomes change, but through the backlog. The product owner can prioritise it for the next sprint (or, in an emergency, cancel the sprint), but the sprint's goal isn't changed casually."],
['h',"Which section of an SRS should record \"The system assumes all clinics have at least a 2G mobile signal\"?",["Assumptions and dependencies","Functional requirements","External interface requirements","Glossary and definitions"],0,"An assumption is a condition believed true that, if false, would change the requirements. Recording it lets the team revisit requirements if it turns out to be wrong (e.g. offline mode for clinics without signal)."],
['m',"Which model best shows the life cycle of a loan application, from Submitted to Under Review to Approved or Rejected?",["A state machine diagram","A class diagram","A use-case diagram","A deployment diagram"],0,"State machine diagrams model the states an object passes through and the events that trigger transitions. Use cases show actor goals; class diagrams show structure."],
['h',"A farmers' subsidy system is being designed. The team interviews ministry officials and IT staff only. Which risk is greatest?",["Missing requirements from farmers and field agents","Too many conflicting requirements from ministry and IT staff to manage","An SRS that is too detailed for developers","Use cases that have too many alternative flows"],0,"Missing stakeholders means missing requirements: the farmers (end users) and field agents may have different needs (low literacy, poor connectivity, local languages). Discovering these late is very expensive."]
]});
