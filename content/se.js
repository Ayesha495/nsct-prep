NSCT.course({id:'se', name:'Software Engineering', short:'SE', section:1,
intro:String.raw`The core SE course (10% of Section I). Your Section II courses (Construction, Quality, Requirements) go deeper on testing and requirements, so this course concentrates on process models, Agile/Scrum, UML modelling, architecture and design patterns, evolution, and project management maths (estimation, critical path, risk exposure).`,
lessons:[
['Nature of software and professional practice', String.raw`
## Software is different from hardware
- It's **engineered, not manufactured**: the cost is in development, and copies are free.
- It **doesn't wear out**, but it **deteriorates**: every change risks introducing defects and eroding the design. The failure curve rises with each change, instead of following hardware's "bathtub" curve.
- Most software is still custom-built or configured, and much of it is legacy.
Application domains: system software, application software, engineering/scientific, embedded, product-line, web/mobile, AI.

## Software engineering
"The application of a systematic, disciplined, quantifiable approach to the development, operation and maintenance of software." Layers: **quality focus → process → methods → tools**.
Generic **framework activities**: communication, planning, modelling, construction, deployment. Umbrella activities: project tracking, risk management, QA, configuration management, reviews, measurement.

## Professional and ethical practice (ACM/IEEE Software Engineering Code)
Act in the **public interest** first, then the client/employer, then the product. Be honest about estimates, and don't approve software you believe is unsafe. If your manager wants to ship a release that you know exposes citizens' CNIC data, you **document and escalate** the risk; you don't quietly comply or leak it publicly.
Issues: confidentiality, competence, intellectual property rights, computer misuse.
`],
['Software process models', String.raw`
| Model | Shape | Choose when | Weakness |
|---|---|---|---|
| **Waterfall** | sequential phases with sign-off | requirements **stable and well understood**, regulation or fixed contract | late feedback; change is expensive |
| **V-model** | waterfall + a test level paired with each phase | safety-critical work, strong verification | as rigid as waterfall |
| **Incremental** | deliver the system in usable increments | early partial delivery wanted | the architecture must allow growth |
| **Prototyping** | build a quick mock to clarify requirements | **users can't articulate requirements** (especially the UI) | a throwaway prototype risks being shipped |
| **Spiral** (Boehm) | iterative cycles, each with **explicit risk analysis** | **large, high-risk** projects | needs risk expertise; costly |
| RUP / Unified Process | inception, elaboration, construction, transition; iterative | large OO projects | heavyweight |
| **Agile** (Scrum, XP, Kanban) | short iterations, working software, customer collaboration | requirements change, fast feedback needed | less up-front documentation and predictability |

**Plan-driven vs agile** is a spectrum. Hybrid approaches are common. A government payroll with fixed rules and staged approvals suits plan-driven development; a startup's evolving app suits agile.
`],
['Agile development: Scrum, XP, Kanban', String.raw`
## Agile Manifesto values ("over" means: we value the left more)
1. **Individuals and interactions** over processes and tools.
2. **Working software** over comprehensive documentation.
3. **Customer collaboration** over contract negotiation.
4. **Responding to change** over following a plan.
Principles: frequent delivery, welcome changing requirements, sustainable pace, simplicity, self-organising teams, regular reflection.

## Scrum
| Roles | Events | Artifacts |
|---|---|---|
| **Product Owner**: owns and **orders the Product Backlog**, maximises value | **Sprint** (fixed 1–4 weeks) | **Product Backlog** |
| **Scrum Master**: coach, removes impediments, protects the process (not a project manager) | Sprint Planning | **Sprint Backlog** |
| **Developers**: self-organising, cross-functional; decide *how* to do the work | **Daily Scrum** (15 min) | **Increment** (meets the Definition of Done) |
| | Sprint Review (show the increment to stakeholders) | |
| | **Sprint Retrospective** (improve the process) | |

- New requests during a sprint go to the **Product Backlog**; the PO orders them for a **future** sprint. The sprint goal isn't changed mid-sprint (only the PO can cancel a sprint).
- **Story points** estimate relative effort. **Velocity** = points completed per sprint. Forecast: velocities 30, 34, 26 → average 30 → a 240-point backlog takes 8 sprints = **16 weeks** with 2-week sprints.
- User story: "As a «role», I want «goal» so that «benefit»", with acceptance criteria.

## XP (Extreme Programming) practices
Pair programming, **test-first development (TDD)**, **continuous integration**, small releases, **refactoring**, simple design, collective code ownership, coding standards, sustainable pace, on-site customer. "Big design up front" is the **opposite** of XP.

## Kanban
Visualise the flow on a board, **limit work in progress (WIP)**, measure lead time, no fixed iterations.
`],
['Requirements in the core course', String.raw`
(Your Section II course "Software Requirement Engineering" goes much deeper. This is the core summary.)
- **Functional requirements**: what the system **does** ("The system shall let a student download a fee challan").
- **Non-functional requirements**: how well, and under what constraints: performance ("95% of requests within 2 s"), security, usability, reliability, availability, scalability, portability, maintainability, legal.
- **Domain requirements** come from the application domain (e.g. HEC rules).
- RE process: **elicitation → analysis → specification (SRS) → validation**, with requirements management throughout.
- Good requirements are complete, consistent, unambiguous, **verifiable/testable**, feasible and traceable. "The system should be fast" isn't testable; "page loads in ≤ 2 s on 4G for 95% of requests" is.
`],
['System modelling and UML', String.raw`
Models are abstractions used to understand, discuss and document a system. Sommerville's perspectives:
| Perspective | Purpose | UML/diagram |
|---|---|---|
| **Context** | system boundary and **external systems** (NADRA verification, bank gateway, SMS service) | context diagram, top-level DFD |
| **Interaction** | user ↔ system and component ↔ component interactions | **use case diagram**, **sequence diagram** |
| **Structural** | organisation of the system and its data | **class diagram**, component, deployment |
| **Behavioural** | dynamic behaviour in response to data or events | **activity diagram** (workflow, with parallel **fork/join**), **state machine diagram** (object lifecycle) |

## Picking the right UML diagram
| Need | Diagram |
|---|---|
| **Order of messages** between Customer, ATM and Bank over time | **Sequence** |
| An order's lifecycle: placed → paid → shipped → delivered / cancelled | **State machine** |
| A business workflow with decisions and **parallel** steps | **Activity** |
| Classes, attributes, operations, relationships and **multiplicities** | **Class** |
| What actors can do with the system | **Use case** |
| Which software runs on which hardware node | **Deployment** |
| Components and their interfaces | **Component** |

## Use case relationships
- **«include»**: the base use case **always** uses the included one ("Withdraw cash" always includes "Authenticate PIN"). The arrow points to the included use case.
- **«extend»**: **optional/conditional** behaviour added at an extension point ("Print receipt" extends "Withdraw cash"). The arrow points to the base use case.
- Generalisation between actors or use cases.

## Class diagram details
Visibility «+» public, «-» private, «#» protected. Multiplicity «1», «0..1», «*», «1..*». Composition ◆ (an OrderLine can't exist without its Order: Order ◆— 1..* OrderLine), aggregation ◇, inheritance (hollow triangle), dependency (dashed arrow), interface realisation (dashed line + hollow triangle).

## Model-driven engineering (MDE)
Models, not code, are the primary artefacts: platform-independent models are transformed (partly automatically) into platform-specific models and code (MDA). Pros: higher abstraction, portability. Cons: tooling, and models drifting from the code.
`],
['Architecture and design', String.raw`
**Architectural design** decides the system's major components and how they interact. It drives the non-functional qualities (performance, security, availability, maintainability).

| Pattern | Idea | Good for | Watch out |
|---|---|---|---|
| **Layered** | presentation → business → data; each layer uses the one below | separation of concerns, replaceable layers | **overhead of passing through layers**; changes can ripple |
| Client-server | services on servers, clients request them | web systems | the server is a bottleneck / single point of failure |
| **MVC** | Model (data/logic), View (UI), Controller (input) | **same data in several UIs** (web + mobile); separates UI from logic | complexity for tiny apps |
| Pipe and filter | a chain of transformations | data processing, compilers | poor for interactive systems |
| Repository | components share a central data store | IDEs, data-heavy systems | the repository is a bottleneck |
| **Microservices** | small, independently deployable services, each with its own data | large orgs, independent scaling and teams | **operational overhead**: network calls, distributed data, monitoring |
| Event-driven | components react to events/messages | decoupled, asynchronous systems | harder to trace |

For a 4-person startup with an unclear domain and a 3-month MVP: start with a **modular monolith** and split out services later if needed. Microservices from day one is a classic over-engineering trap.

## Design quality: cohesion and coupling
- **High cohesion**: a module does one well-defined job. A «UserManager» that sends emails, writes logs, builds PDFs *and* validates passwords has **low cohesion**.
- **Low coupling**: modules depend little on each other's internals.
- Aim for **high cohesion, low coupling**.

## SOLID
| Principle | Meaning | Violation |
|---|---|---|
| **S**ingle responsibility | one reason to change | the god-class UserManager |
| **O**pen/closed | open for extension, closed for modification | adding a shape means editing a big «switch» in AreaCalculator |
| **L**iskov substitution | subtypes must be usable wherever the base type is | Square extends Rectangle: setting the width also changes the height, so code written for Rectangles breaks |
| **I**nterface segregation | many small interfaces, not one fat one | Printer forced to implement «fax()» |
| **D**ependency inversion | depend on abstractions, not concrete classes | business logic calls «new MySqlRepo()» directly |
`],
['Design patterns', String.raw`
Reusable solutions to recurring design problems (from the "Gang of Four").
| Pattern | Category | Problem it solves | Example |
|---|---|---|---|
| **Singleton** | creational | exactly one instance, global access | config, logger. Drawbacks: **hidden global state, hard to unit test**, thread-safety issues |
| **Factory Method** | creational | let subclasses or a method decide which class to instantiate | «NotificationFactory.create("sms")» |
| Abstract Factory | creational | create families of related objects | UI widgets per theme |
| Builder | creational | step-by-step construction of complex objects | building a long HTTP request |
| **Adapter** | structural | make an incompatible interface fit the one you expect | wrap a legacy SMS library behind your «Notifier» interface |
| **Facade** | structural | one simple interface to a complex subsystem | «CheckoutService» hides payment, inventory, shipping |
| **Decorator** | structural | add responsibilities dynamically by wrapping | add encryption, then compression, to a stream |
| Proxy | structural | a stand-in controlling access | lazy loading, access control, caching |
| Composite | structural | treat a tree of objects uniformly | folders and files |
| **Observer** | behavioural | notify all subscribers when the subject changes | price changes → every dashboard updates |
| **Strategy** | behavioural | interchangeable algorithms selected at run time, replacing if/else chains | fee calculation per payment method |
| Command | behavioural | wrap a request as an object | undo/redo, job queues |
| Template Method | behavioural | fixed skeleton, subclasses fill in steps | report generation |
| State | behavioural | behaviour changes with internal state | order lifecycle |

Adapter vs Facade: Adapter **converts one interface into another**; Facade **simplifies many** into one. Decorator vs Proxy: Decorator **adds behaviour**; Proxy **controls access**. Strategy vs State: Strategy is chosen by the client; State changes itself.

## Implementation issues
Reuse (libraries, frameworks, COTS), configuration management, host-target development, open source and licensing (GPL is copyleft; MIT/Apache are permissive).
`],
['Testing and quality in the core course', String.raw`
(Covered in depth in "Software Quality Engineering".)
- **Development testing**: unit → component/integration → system. **Release testing** by a separate team; **user/acceptance testing** (alpha, beta, acceptance).
- **Verification**: "are we building the product right?" (conforms to the spec). **Validation**: "are we building the right product?" (meets real needs).
- **Black-box** (from the spec: equivalence partitioning, boundary values) vs **white-box** (from the code: statement/branch coverage).
- **Regression testing**: re-run tests after changes to catch breakage; it's automated in CI.
- Test-driven development: write a failing test → make it pass → refactor.
- Testing can show the **presence** of bugs, never their absence (Dijkstra).
- **SQA**: reviews, inspections, standards, metrics, process audits. Quality must be built in, not tested in.
`],
['Software evolution and maintenance', String.raw`
Most lifetime cost is **after** the first release.
| Maintenance type | Purpose | Example |
|---|---|---|
| **Corrective** | fix defects | crash on an empty cart |
| **Adaptive** | adapt to a changed **environment** | a new OS permission model, a new tax law, a new payment gateway API |
| **Perfective** | add or improve features and performance from user requests | a dark mode, faster reports |
| **Preventive** | improve future maintainability without changing behaviour | refactoring, updating documentation |

## Lehman's laws (selected)
- **Continuing change**: a system used in the real world must keep changing or it becomes progressively less useful.
- **Increasing complexity**: as it changes, its structure degrades unless work is done to reduce the complexity.
- Others: self-regulation, conservation of familiarity, continuing growth, declining quality.

## Legacy systems
Options: keep maintaining, **re-engineer** (restructure, translate, re-document while keeping the functionality), wrap it behind new interfaces, or replace it. **Refactoring** improves internal structure without changing external behaviour; it needs tests as a safety net.
`],
['Project management, configuration management and process improvement', String.raw`
## Estimation
- **LOC-based**, **Function Points** (count inputs, outputs, inquiries, internal files, external interfaces, weighted → UFP × value adjustment factor), **COCOMO** (Effort = a × KLOC^b × multipliers), expert judgement / planning poker.
- FP example: UFP 200 × VAF 1.1 = 220 FP; at 10 FP per person-month → **22 person-months**.
- **PERT** three-point estimate: E = (O + 4M + P) / 6. O = 4, M = 6, P = 14 → (4 + 24 + 14)/6 = **7**.

## Scheduling
Work breakdown structure → activities with durations and dependencies → network diagram → **critical path** = the longest path; it determines the minimum project duration. Activities on it have **zero slack**.
Example: A (3 days), then B (2) and C (4) both after A, then D (2) after B and C. Paths: A-B-D = 7, **A-C-D = 9** → duration 9; B's slack = 9 − 7 = **2 days**. **Gantt charts** show the schedule over time; milestones mark key points.

## People
**Brooks's law**: "adding manpower to a late software project makes it later", because of ramp-up time and communication overhead. Channels = n(n−1)/2: 5 people → 10, **10 people → 45**.

## Risk management
Identify → analyse → plan → monitor. **Risk exposure = probability × loss**: address the highest first.
R1: 50% × Rs 400k = 200k; **R2: 10% × Rs 5M = 500k**; R3: 30% × Rs 1M = 300k → R2 first, even though it's the least likely.
Strategies: avoid, mitigate (minimise), transfer, accept with a contingency plan. Risk types: project (staff leaving), product (a component underperforms), business (a competitor launches first).

## Configuration management (CM)
Version control, system building, change management, release management. A **baseline** is a formally reviewed and agreed version that can **only change through formal change control** (a change request → impact analysis → a Change Control Board decision).

## Process improvement
Measure → analyse → change. **CMMI** maturity levels: 1 Initial (ad hoc) → 2 **Managed** (project-level planning and tracking) → 3 **Defined** (organisation-wide standard processes) → 4 Quantitatively managed → 5 Optimising.
`],
['Traps checklist', String.raw`
1. Waterfall for **stable** requirements; prototyping for **unclear** ones; spiral for **high-risk** projects.
2. The **Product Owner** orders the backlog; the Scrum Master isn't a manager; nobody adds work mid-sprint.
3. Velocity is a team's own measure; forecast = backlog ÷ average velocity.
4. Sequence = message order; state = an object's lifecycle; activity = workflow with parallelism.
5. «include» = always; «extend» = optional.
6. Adapter converts; Facade simplifies; Decorator adds; Proxy controls.
7. Observer = notify subscribers; Strategy = swap algorithms.
8. Open/closed violation = editing existing code (a switch) for every new type. Liskov = the Square/Rectangle problem.
9. Adaptive = the environment changed; perfective = new features; corrective = bugs; preventive = refactoring.
10. **Critical path = the longest path**; slack on it = 0.
11. **Risk exposure** = probability × loss, not probability alone.
12. Brooks's law: n(n−1)/2 communication channels.
13. Microservices aren't the default answer for small teams.
`]
],
qs:[
['e',"A provincial payroll system has fixed, well-understood rules set by law, and each phase needs formal sign-off from finance before the next can start. Which process model fits best?",["Waterfall","Scrum","Throwaway prototyping","Kanban"],0,"Stable requirements and staged formal approvals suit a plan-driven sequential model. Scrum and Kanban shine when requirements change; prototyping is for when requirements are unclear."],
['e',"A large defence project has high technical uncertainty, and management wants every iteration to begin with an explicit risk analysis. Which model is designed for this?",["Spiral model","Waterfall model","Code-and-fix","V-model"],0,"Boehm's spiral model is risk-driven: each loop identifies and resolves the major risks before committing to more development. Waterfall and the V-model have no recurring risk analysis built in."],
['m',"A client wants a new mobile app but can't describe what the screens should look like or how the flow should work. What approach should the team take first?",["Build a quick prototype to clarify requirements","Write a detailed SRS before showing anything","Start full development and adjust at the end","Run load tests to discover the requirements"],0,"Prototyping lets users react to something concrete, which brings out requirements they couldn't articulate. A detailed SRS written up front would be guesswork, and late adjustment is expensive."],
['e',"In Scrum, who is responsible for ordering the Product Backlog?",["The Product Owner","The Scrum Master","The Developers, by vote","The project manager"],0,"The Product Owner maximises value by ordering the backlog. The Scrum Master coaches the process. Scrum defines no 'project manager' role at all."],
['m',"Halfway through a sprint, the CEO asks the team to add a new feature to the current sprint. What should happen in Scrum?",["It goes to the Product Backlog for a later sprint","The team adds it to the current sprint at once","The Scrum Master assigns it to a developer","The team cancels the sprint and starts a new one"],0,"The Sprint Backlog protects the sprint goal. New work goes to the Product Backlog, where the PO orders it for a future sprint. Only the PO may cancel a sprint, and only when its goal has become obsolete; a new request doesn't justify that."],
['m',"A team's last three sprints delivered 30, 34 and 26 story points. Sprints last 2 weeks, and the remaining backlog is 240 points. Roughly how long will the remaining work take?",["About 16 weeks","About 8 weeks","About 14 weeks","About 20 weeks"],0,"Average velocity = 90/3 = 30 points per sprint. 240/30 = 8 sprints × 2 weeks = 16 weeks. '8 weeks' confuses sprints with weeks."],
['e',"Which statement is one of the four values of the Agile Manifesto?",["Working software over comprehensive documentation","Processes and tools over individuals and interactions","Contract negotiation over customer collaboration","Following a plan over responding to change"],0,"The manifesto values individuals and interactions, working software, customer collaboration, and responding to change. The other three options reverse those values."],
['m',"Which of these is NOT an Extreme Programming (XP) practice?",["Big design up front","Pair programming","Test-first development","Continuous integration"],0,"XP favours simple, emerging design that is refined by refactoring. A large up-front design phase is the plan-driven opposite."],
['e',"«The system shall return search results within 2 seconds for 95% of requests.» What kind of requirement is this?",["Non-functional (performance)","Functional","Domain requirement","Business rule"],0,"It describes *how well* the system does something (speed), not *what* it does. It's a measurable, testable non-functional requirement."],
['e',"Which UML diagram shows the order of messages exchanged between Customer, ATM and Bank Server during a cash withdrawal?",["Sequence diagram","Class diagram","State machine diagram","Deployment diagram"],0,"Sequence diagrams show objects and their lifelines, with messages ordered in time from top to bottom. Class diagrams show structure; state diagrams show one object's lifecycle."],
['m',"An online order moves through Placed → Paid → Shipped → Delivered, and can be Cancelled from Placed or Paid. Which UML diagram models this best?",["State machine diagram","Sequence diagram","Use case diagram","Component diagram"],0,"These are states of one object, with transitions triggered by events: a state machine. A sequence diagram would show messages between objects, not the order's lifecycle."],
['m',"At an ATM, 'Withdraw Cash' **always** requires 'Authenticate PIN', and 'Print Receipt' happens **only if** the customer asks. Which relationships fit?",["PIN «include»; receipt «extend»","PIN «extend»; receipt «include»","Both should use «include»","Both should use «extend»"],0,"«include» = mandatory behaviour that is always reused; «extend» = optional, conditional behaviour added at an extension point."],
['m',"Each Order contains one or more OrderLines. An OrderLine belongs to exactly one Order and is meaningless without it. How should the class diagram show this?",["Composition: Order ◆— 1..* OrderLine","Aggregation: Order ◇— 0..* OrderLine","Inheritance: OrderLine extends Order","Dependency: Order ⇢ OrderLine"],0,"The part's lifetime depends on the whole (filled diamond), and an order has at least one line (1..*). Aggregation implies the lines could exist independently, and 0..* would allow empty orders."],
['e',"Which UML diagram shows a business workflow, including steps that run in parallel using fork and join bars?",["Activity diagram","Sequence diagram","Class diagram","Object diagram"],0,"Activity diagrams model workflows, with decisions and concurrency (fork/join). Sequence diagrams can't show parallel workflow branches clearly."],
['m',"Early in a project, the team needs to show which external systems an admissions portal talks to (an identity verification service, a bank payment gateway, an SMS service). Which model is most appropriate?",["A context model","A state machine model","A detailed class diagram","An activity diagram"],0,"Context models define the system boundary and the external systems around it. That's a scoping decision made before internal design begins."],
['m',"The same student data must be shown both on a web portal and in a mobile app, and the business rules must stay independent of either UI. Which architecture fits?",["Model-View-Controller","Pipe and filter","Repository with a shared blackboard","Peer-to-peer"],0,"MVC separates the model (data and rules) from the views (web and mobile) and controllers, so the UIs can change without touching the business logic. Pipe-and-filter is for data transformation chains."],
['m',"What is a well-known drawback of a strict layered architecture?",["Every request crosses layers, adding overhead","Layers can never be replaced independently","It forces the database to be part of the UI","It can't be used for web applications"],0,"Strict layering forces calls through every intermediate layer, which costs performance. Being able to replace layers independently is a key *benefit*."],
['h',"A 4-person startup must ship an MVP in 3 months. The domain is still unclear and nobody on the team has DevOps experience. Which architecture is the best choice?",["A modular monolith, splitting out services later","Microservices from day one, for scalability","A separate serverless function for each class","A peer-to-peer architecture with no servers"],0,"Microservices add network calls, distributed data, deployment pipelines and monitoring for every service, a heavy load for 4 people with an unclear domain. A well-modularised monolith keeps the option of splitting later."],
['m',"A «UserManager» class sends emails, writes logs, formats PDF reports and validates passwords. What is the problem?",["Low cohesion: split it by responsibility","High cohesion: it centralises the logic","Loose coupling: modules are too independent","Good encapsulation of all user features"],0,"Unrelated responsibilities in one class mean low cohesion and a Single Responsibility violation: it has many reasons to change. Split it into focused classes."],
['e',"When a share price changes, every subscribed dashboard must update automatically, and dashboards can subscribe or unsubscribe at run time. Which design pattern fits?",["Observer","Singleton","Adapter","Builder"],0,"Observer: the subject keeps a list of observers and notifies all of them when its state changes. That's exactly publish-subscribe."],
['m',"Fees are calculated differently for mobile wallets, cards and bank transfers, the method is chosen at run time, and new methods get added often. The current code is a long if/else chain. Which pattern should replace it?",["Strategy","Observer","Facade","Singleton"],0,"Strategy wraps each fee algorithm behind a common interface, so the right one is picked at run time and new methods are added without editing existing code (open/closed)."],
['m',"Your code depends on a «Notifier» interface with «send(to, msg)». A legacy SMS library you must use exposes «transmit(msisdn, payload, flags)». Which pattern lets you use it without changing either side?",["Adapter","Decorator","Observer","Factory Method"],0,"An Adapter wraps the legacy class and translates «send()» into «transmit()». A Decorator would add behaviour while keeping the *same* interface."],
['m',"Which is a well-known drawback of the Singleton pattern?",["Hidden global state that hinders unit testing","It always creates too many objects","It only works in non-OO languages","It forces every class to inherit from it"],0,"Singletons act as global variables: dependencies are hidden, tests can't easily swap in fakes, and state leaks between tests. They also need care with threads."],
['m',"A checkout must coordinate the payment, inventory, shipping and notification subsystems, but the UI team wants one simple call. Which pattern provides that?",["Facade","Adapter","Prototype","Command"],0,"A Facade provides a single, simplified interface (e.g. «CheckoutService.placeOrder()») over a complex subsystem. An Adapter converts one interface into another instead of simplifying many."],
['m',"Every time a new shape is added, developers must edit a large «switch» statement inside «AreaCalculator». Which SOLID principle is violated?",["Open/Closed","Single Responsibility","Liskov Substitution","Interface Segregation"],0,"Code should be open for extension but closed for modification. With polymorphism (each shape implements «area()»), a new shape needs no edits to existing classes."],
['h',"«Square» extends «Rectangle», and its «setWidth» also changes the height. Code that sets a rectangle's width to 4 and height to 5 then expects an area of 20, but gets 25 for a Square. Which principle is violated?",["Liskov Substitution","Open/Closed","Dependency Inversion","Interface Segregation"],0,"A subtype must work wherever its base type is expected without breaking callers' assumptions. Square can't honour Rectangle's independent width/height contract, so it breaks Liskov substitution."],
['m',"A banking app must be updated because the mobile OS changed its permission model and the old storage API is deprecated. What type of maintenance is this?",["Adaptive","Corrective","Perfective","Preventive"],0,"Adapting to a changed environment (OS, hardware, laws, external APIs) is adaptive maintenance. Corrective fixes bugs; perfective adds features; preventive improves maintainability."],
['m',"Developers restructure a module and update its documentation to make future changes easier, without changing what it does. What type of maintenance is this?",["Preventive","Perfective","Corrective","Adaptive"],0,"Work aimed at future maintainability, with no change in behaviour, is preventive (e.g. refactoring). Perfective adds or improves features that users see."],
['m',"'A system used in a real-world environment must be continually adapted, or it becomes progressively less satisfactory.' This statement is:",["Lehman's law of continuing change","Brooks's law of late projects","Conway's law of system structure","Parkinson's law of work expansion"],0,"Lehman's first law. Brooks's law is about adding people to late projects; Conway's law says system structure mirrors the organisation's communication structure."],
['m',"A project has 200 unadjusted function points and a value adjustment factor of 1.1. The team delivers 10 function points per person-month. What is the estimated effort?",["22 person-months","20 person-months","2,200 person-months","18 person-months"],0,"Adjusted FP = 200 × 1.1 = 220. Effort = 220 ÷ 10 = 22 person-months. Using the unadjusted 200 gives 20."],
['h',"Task A takes 3 days. B (2 days) and C (4 days) both start after A. D (2 days) starts after both B and C. What are the minimum project duration and B's slack?",["9 days; B has 2 days of slack","7 days; B has 0 days of slack","11 days; B has 2 days of slack","9 days; C has 2 days of slack"],0,"Paths: A-B-D = 7 and A-C-D = 9. The longest path (the critical path) is 9 days. B can slip by 9 − 7 = 2 days without delaying D. C is on the critical path, so its slack is 0."],
['m',"A late project's team grows from 5 to 10 developers. How do the pairwise communication channels change?",["From 10 to 45","From 5 to 10","From 10 to 20","From 25 to 100"],0,"Channels = n(n−1)/2: 5 → 10 and 10 → 45. This overhead, plus the time to bring new people up to speed, is why Brooks's law says adding people to a late project makes it later."],
['m',"PERT estimates for a task: optimistic 4 days, most likely 6, pessimistic 14. What is the expected duration?",["7 days","8 days","6 days","9 days"],0,"E = (O + 4M + P) / 6 = (4 + 24 + 14) / 6 = 42/6 = 7. A simple average of the three values, (4 + 6 + 14)/3 = 8, is the trap."],
['m',"Risks: R1 has a 50% chance of a Rs 400k loss, R2 a 10% chance of Rs 5M, and R3 a 30% chance of Rs 1M. Which should be addressed first?",["R2, with the highest exposure (Rs 500k)","R1, because it's the most likely","R3, because it's in the middle","All equally, since each has a non-zero chance"],0,"Exposure = probability × loss: R1 = 200k, R2 = 500k, R3 = 300k. R2 is the least likely but has the highest expected loss."],
['m',"In configuration management, what is a 'baseline'?",["An agreed version changed only by formal change control","The first commit in a git repository","The minimum hardware the software needs","A backup copy kept on an external drive"],0,"A baseline is a reviewed and approved configuration (e.g. the release 2.0 requirements and code) that changes only through change requests and a change control board."],
['m',"An organisation has documented standard processes that are tailored and used across **all** of its projects. Which CMMI maturity level does this describe?",["Level 3: Defined","Level 2: Managed","Level 4: Quantitatively Managed","Level 5: Optimizing"],0,"Level 2 means each project is planned and tracked. Level 3 means the processes are standardised across the whole organisation. Level 4 adds statistical control; level 5 adds continuous improvement."],
['e',"Which statement about software, compared with hardware, is correct?",["It doesn't wear out, but it deteriorates with change","It wears out physically after heavy use","It's manufactured like hardware, at a cost per copy","Its failure rate only falls over time with use"],0,"Software has no physical wear, but each change can introduce defects and erode the design, so its quality declines over time. Most of its cost is development, not production of copies."],
['m',"Your manager tells you to release a build that you know exposes citizens' CNIC numbers through an unprotected API, because a deadline is near. What does the software engineering code of ethics expect?",["Document the risk and escalate it before release","Release it quietly and fix it in the next update","Post the vulnerability publicly to force a fix","Release it, since the manager takes responsibility"],0,"The code puts the public interest first: don't approve software you believe is unsafe, and raise concerns through proper channels. Going public straight away risks exposing citizens before a fix exists, and 'my manager decided' doesn't remove your professional duty."]
]});
