// Part B: prompt-writing lab. Scenarios and examples are original; the rubric structure follows the HEC NSCT 2027 spec (indicators paraphrased).
NSCT.prompt = {
guide:String.raw`
## What Part B is
30 minutes. You get one long, messy, real-world scenario (the official sample is a flood early-warning system). You do **not** solve it. You write a **300–600 word prompt** that would make an AI assistant your technical partner for solving it. **Only your prompt is marked**, out of 100, against five criteria. Nobody runs it through an AI; examiners (or an AI judge, then a human check) look for specific things your words ask for.

> The whole game: the marks are for what your prompt **asks the AI to do**. A fact you copy from the scenario earns nothing unless you turn it into a request ("Given the 6-hour lead-time target, compute…").

## The five criteria, in plain words
| | Criterion | Marks | What it rewards |
|---|---|---|---|
| C1 | Knowledge application and abstraction | 20 | Thinking like an engineer: split the system into parts, ask for **models** (architecture, data flow, state machine), ask for a **quantitative basis** (trade-offs, numbers), turn needs into measurable targets |
| C2 | Problem identification and formulation | 25 | Framing the **real** problem (not "build an app"), **investigating causes before designing**, naming **conflicts** between requirements, stakeholders including weak voices, facts vs assumptions |
| C3 | Design and evaluation | 25 | End-to-end design incl. a degraded mode, **alternatives compared**, **metrics / acceptance tests**, **safety** (failure modes, fail-safe, human approval), **society** (language, literacy, gender, disability), environment and law, fitting the **budget, time and team** |
| C4 | Tools, techniques and limitations | 20 | Naming fitting tool/technique **classes**, justifying them, **stating each one's limitations**, adapting where off-the-shelf fails, validating tools, and the **AI's own limits** |
| C5 | Prompt craft and verifiability | 10 | Role + context + goal, clear structure, specified output format, asking the AI to state assumptions / flag uncertainty / ask questions, referring to the scenario without copying it |

Each criterion gets a level 0–4 from how many of its indicators you hit; marks = weight × level ÷ 4. Some indicators are **required** for the top levels (marked in the lab). Missing a required one drops you a level even if your count is high.
- C1: level 4 needs 4+ indicators **including b (models) and c (quantitative basis)**.
- C2: level 4 needs 5+ **including b (root causes) and c (3+ conflicts)**.
- C3: level 4 needs 6+ **including c (metrics), d (safety), e (society)**.
- C4: level 4 needs 5+ **including c (limitations)**.
- C5: level 4 needs all 5.
Bands: **80+ Distinguished, 65–79 Proficient, 50–64 Competent, below 50 Not yet competent.**

## Crediting rules that catch people
1. **Name-dropping is worth zero.** "Use AI, IoT and blockchain" earns nothing. "Compare LoRaWAN vs GSM telemetry for rural gauges on cost and coverage, and state where each fails" earns C4.a, b and c.
2. **Length isn't rewarded.** 450 focused words beat 600 padded ones. Don't go over 600.
3. A clear **technical error** caps that criterion at level 3. Don't bluff numbers or standards.
4. Depth in your own specialisation is fine, but C1 and C3 still need the **whole** chain covered.

## A template you can fill in under pressure
~~~
1. ROLE AND GOAL
You are a senior <relevant> engineer advising <who>. Help me <decide/design/plan> <the real goal, framed as an outcome, not "an app">.

2. CONTEXT (brief, in my words)
Key constraints: <budget, timeline, team size, infrastructure>. What failed before: <...>, cause unknown.

3. FIRST, INVESTIGATE (before any design)
- Give 3-4 hypotheses for why <past failure> happened and what evidence would confirm or rule out each.
- Separate known facts / my assumptions / unknowns. Point to prior practice in comparable places.
- List stakeholders and how their needs differ, including <weaker voices>.
- Name at least 3 requirement conflicts (<X vs Y>, <A vs B>, <C vs D>) and propose decision rules.

4. MODEL IT
- Break the system into sub-systems <...>. Draw an architecture / data-flow description and a state machine for <the key object's life cycle>.
- Turn targets into numbers: <e.g. lead time, false-alarm limit>; explain the trade-off between <two metrics>.

5. DESIGN AND EVALUATE
- Propose 2 alternative designs, compare them on <cost, reliability, skills, time>.
- Include a degraded mode when <internet/power/staff> fail.
- Safety: failure modes, fail-safe default, who authorises <critical action>, abuse/spoofing.
- Inclusion: languages, low literacy, women, persons with disabilities. Law: data protection, <sector rules>. Environment: power, e-waste.
- Define acceptance tests and metrics. Show the design fits <budget, time, team>.

6. TOOLS
For each tool/technique class you suggest (<e.g. telemetry, ML forecasting, SMS gateway>): why it fits here vs alternatives, its limitations, what must be adapted, and how we validate it (pilot, historical data, drills).

7. HOW TO ANSWER
Numbered sections matching the above, tables for comparisons, under <N> words. State assumptions, mark uncertain claims, cite sources I can check, and ask me up to 3 clarifying questions first if something critical is missing. Don't invent local statistics.
~~~
That skeleton alone, filled in with scenario specifics, hits most indicators. Fill it in, don't recite it: every bullet must mention **this** scenario's details.

## Worked example — practice scenario: "Dengue Watch"
*A provincial health department wants to predict dengue outbreaks two weeks early in 12 districts, using hospital reports (often late, some on paper), weather data and larva-survey teams. Last year's pilot dashboard was ignored by district officers. Budget PKR 40 m, 8 months, a 3-person data team.*

### Weak prompt (would score about 15–25)
> Act as an expert. Build a dengue prediction app using AI and machine learning for the health department. It should use hospital data and weather data and show a dashboard with maps. Make it accurate and user-friendly and use the latest technologies like cloud and big data. Give me the full code and design.

Why it's weak: "build an app" framing (no C2.a), no investigation of why the pilot was ignored (no C2.b), no conflicts or stakeholders, tool names with no purpose (C4 ≈ level 1), "accurate" and "user-friendly" aren't measurable (no C3.c), no safety, inclusion, budget or limitations, and no output format. Only a vague role (C5.a) earns anything.

### Strong prompt (about 430 words, would score in the 80s–90s)
> **Role and goal.** You are a public-health informatics engineer advising a provincial health department. Help me plan an early-warning capability that gets district teams to act on dengue risk about two weeks before cases peak, within PKR 40 m, 8 months and a 3-person data team. The goal is earlier spraying and hospital preparation, not a dashboard.
>
> **1. Investigate first.** Last year's pilot dashboard was ignored. Give 3–4 hypotheses (e.g. late data, no clear action attached to alerts, low trust, wrong channel) and what evidence would confirm each. Separate facts, my assumptions and unknowns, and summarise what comparable programmes elsewhere learned, with sources I can check.
>
> **2. Stakeholders and conflicts.** Map stakeholders: district health officers, hospital record clerks, larva-survey teams (mostly women field workers), citizens in informal settlements, the department's IT cell. Identify at least three conflicts — early warning vs false alarms that waste spraying budget, sharing case locations vs patient privacy, a sophisticated model vs a team of three maintaining it — and propose decision rules for each.
>
> **3. Model the system.** Split it into data collection, cleaning/integration, forecasting, alert decision and response tracking. Describe the data flow and a state machine for an alert (raised → reviewed → issued → acted on → closed). Express the targets as numbers: lead time ≥ 10 days, at most 1 false alarm per district per season, and explain the sensitivity/false-alarm trade-off and how to pick the threshold.
>
> **4. Design and evaluate.** Propose two alternatives (e.g. a simple rule-based threshold model vs a statistical/ML forecast) and compare them on accuracy, cost, data needs and maintainability. Include a degraded mode when hospital data is late or paper-only. Cover safety: what happens if the model is wrong, who must approve an alert, and how to stop alert fatigue. Cover inclusion: Urdu and local-language messages, voice/SMS for low-literacy users. Cover privacy law for patient data. Define acceptance tests: hindcast on the last three seasons, plus a two-district pilot.
>
> **5. Tools and limits.** For each technique (time-series forecasting, SMS gateway, mobile data entry for paper reports), justify it against alternatives for our budget and skills, state its limitations (e.g. ML on sparse, missing records), what must be adapted, and how we will validate it.
>
> **Answer format.** Numbered sections matching mine, comparison tables, under 1,200 words. State your assumptions, flag anything uncertain, don't invent local statistics, and ask me up to three clarifying questions before section 4 if critical information is missing.

Why it's strong: every criterion reaches level 3–4: investigation before design (C2.b), three named conflicts (C2.c), models and a numeric trade-off (C1.b, c, e), alternatives, metrics, safety and inclusion (C3.b–e), limitations and validation for each tool (C4.c, e), and a clear role/structure/format/uncertainty instruction (C5).

## Common ways to lose marks
- Asking for "complete code" or "build an app": wrong framing, wastes words.
- Pasting the scenario back. It earns nothing.
- Forgetting **limitations** (C4.c) or **metrics** (C3.c): these are required for the top levels.
- Ignoring the **budget/time/team** constraints (C3.g).
- Forgetting **weak voices** (women, persons with disabilities, low-literacy users, remote areas).
- Never asking the AI to **state assumptions or flag uncertainty** (C5.d) or noting that the AI can invent facts (C4.f).
- Running out of time: spend ~5 min reading and underlining constraints/conflicts, ~20 min writing, ~5 min checking against the five criteria.
`,
scenarios:[
{t:'Heat-wave health alerts', s:String.raw`
## Scenario: "Garmi Guard" (practice)
A fictional megacity of 18 million faces repeated heat waves. Two summers ago a five-day heat wave caused hundreds of deaths, mostly among elderly people, outdoor labourers and residents of dense informal settlements. The city's existing warnings (a press release and TV ticker) reached few of them. Hospitals ran out of beds while some cooling centres stayed empty.

The city government wants a heat-health early-warning and response system before next summer (**7 months**). Budget: **PKR 70 m** capital and **PKR 10 m a year** to run, with a **5-person IT team** in the municipal corporation. Data available: the meteorological department's 3-day forecasts (city-wide, not per neighbourhood), hospital admission records from 14 public hospitals (some on paper, reported weekly), electricity outage schedules, and a list of 60 possible cooling centres (schools, mosques, community halls).

Stakeholders include the health department, ambulance services, the electricity company, mosque committees, labour unions, NGOs working in settlements, ward councillors, and the media. Many residents don't read Urdu or English fluently; many women don't own a phone; mobile networks get congested during emergencies. A councillor wants alerts at the slightest risk; the health department worries that too many alerts will be ignored. Hospitals want patient-level data shared quickly; lawyers warn about privacy. Nobody is sure why the cooling centres were empty last time.
`},
{t:'Digital land records', s:String.raw`
## Scenario: "Zameen Record" (practice)
A province wants to move rural land-ownership records from paper registers kept by local revenue officials to a digital system, so that citizens can check ownership, transfers can be registered quickly, and banks can accept land as loan collateral. A previous attempt five years ago digitised 30% of districts, but disputes rose there: some records were entered wrongly, some officials allegedly changed entries for bribes, and many villagers didn't trust printouts.

Budget: **PKR 120 m** over **12 months**, a **6-person IT team**, and support from 400 revenue officials who have limited computer skills. Records are in Urdu and older ones in Persian script, with hand-drawn maps; many are damaged. Internet is unreliable in a third of the villages. Women's inheritance shares are often not recorded. Courts must be able to rely on records as evidence.

Stakeholders: land owners and tenants, women heirs, revenue officials, banks, courts, the board of revenue, surveyors, and village elders. Conflicts are already visible: speed of digitisation vs accuracy, public transparency vs owners' privacy, removing official discretion vs officials' cooperation, and a modern central database vs offline villages. Someone has suggested "putting it all on blockchain". The province wants a plan, not code.
`},
{t:'Flash-flood warnings', s:String.raw`
## Scenario: "Nala Watch" (practice)
A mountainous district with 40 villages along steep streams (nalas) suffers flash floods after cloudbursts, with sometimes only 1–3 hours between heavy rain and floodwater reaching villages. Last monsoon a flood killed 23 people; a few river gauges existed but two were broken and one sent data nobody was watching at night. Villagers say earlier warnings were often false, so they stopped responding.

The district disaster authority has **PKR 50 m** capital, **PKR 6 m a year**, **10 months**, and a **3-person** technical cell. There's patchy GSM coverage, frequent power cuts, and some villages are reachable only on foot. Weather radar coverage is poor. Records of past floods are partial, in spreadsheets and newspaper reports.

Stakeholders: villagers (many herders away from home in the day), women and children, persons with disabilities, mosque imams who make announcements, the local radio station, police and rescue teams, the telecom company, tourism operators whose guests camp near streams, and the provincial meteorological office. Trade-offs: very short lead time vs false alarms, solar-powered sensors vs theft and vandalism, sirens vs disturbing residents, sharing data openly vs misuse. The authority wants to understand what failed and what to build first.
`},
{t:'Water tanker allocation', s:String.raw`
## Scenario: "Paani Share" (practice)
A city of 6 million has piped water for only some neighbourhoods; the rest depend on water tankers. The water utility runs 300 tankers, but residents of poorer areas complain they wait days while wealthier areas are served within hours. Tanker drivers are suspected of selling water privately. A booking app launched last year was used mainly by smartphone owners; call-centre bookings are still recorded on paper.

The utility has **PKR 35 m**, **6 months** and a **4-person** IT team. Tankers have no GPS; some hydrants have meters, many don't. The utility wants fair, transparent allocation, less theft, and data to plan new pipelines.

Stakeholders: households (including those without smartphones or literacy), women who manage household water, hospitals and schools (priority users), tanker drivers and their union, hydrant operators, ward representatives, the utility's finance department, and a regulator. Conflicts: fairness vs serving whoever pays most, tracking drivers vs their privacy and union resistance, fast service vs priority for hospitals, transparency vs political pressure. Nobody knows how much water is really lost between hydrant and household, or why the app failed to reach poorer areas.
`}
],
criteria:[
{id:'C1', name:'Knowledge application and abstraction', w:20, req:['b','c'], ind:[
 ['a','Breaks the system into its sub-systems or stages, end to end'],
 ['b','Asks for explicit abstract models (architecture/data-flow diagram, state machine, data model)'],
 ['c','Asks for a quantitative or scientific basis (trade-off analysis, thresholds, error rates, capacity)'],
 ['d','Uses software/computing knowledge correctly and suitably for this scenario'],
 ['e','Turns stakeholder needs into measurable targets or model parameters']]},
{id:'C2', name:'Problem identification and formulation', w:25, req:['b','c'], ind:[
 ['a','Frames the real goal as an outcome (e.g. people act in time), not "build an app"'],
 ['b','Treats the past failure\'s cause as unknown; asks for hypotheses and evidence to test them'],
 ['c','Names at least three specific requirement conflicts'],
 ['d','Identifies stakeholders and their different needs, including weaker voices'],
 ['e','Separates facts, assumptions and unknowns; asks for research on prior practice'],
 ['f','Asks for priorities or decision rules for the trade-offs, backed by evidence']]},
{id:'C3', name:'Design and evaluation', w:25, req:['c','d','e'], ind:[
 ['a','Asks for a design across the whole chain, including a degraded mode when infrastructure fails'],
 ['b','Asks for at least two alternative designs compared on stated criteria'],
 ['c','Defines evaluation metrics or acceptance tests'],
 ['d','Public safety: failure modes, fail-safe behaviour, human authorisation, misuse/spoofing'],
 ['e','Society and culture: languages, low literacy, gender, disability, trust'],
 ['f','Environment and law: power, e-waste, data protection, sector regulations'],
 ['g','Fits the stated constraints: budget, timeline, team size, maintenance']]},
{id:'C4', name:'Tools, techniques and limitations', w:20, req:['c'], ind:[
 ['a','Asks for specific, fitting classes of tools or techniques (not buzzwords)'],
 ['b','Asks for each choice to be justified against alternatives and local context'],
 ['c','Requires the limitations of each tool or technique'],
 ['d','Asks how to adapt where off-the-shelf tools won\'t work (messy data, offline use)'],
 ['e','Asks how tools and models will be validated (pilot, historical data, drills)'],
 ['f','Shows awareness of the AI assistant\'s own limits (invented facts, no local knowledge)']]},
{id:'C5', name:'Prompt craft and verifiability', w:10, req:[], ind:[
 ['a','States a role, context and goal for the assistant'],
 ['b','Is structured (sections or numbered asks) and unambiguous'],
 ['c','Specifies the output: deliverables, format, level of detail'],
 ['d','Tells the assistant to state assumptions, ask clarifying questions or flag uncertainty'],
 ['e','Refers to the scenario without copying it, and without padding']]}
],
judge(si, text){
  const sc=this.scenarios[si]||this.scenarios[0];
  const crit=this.criteria.map(c=>`${c.id} ${c.name} (weight ${c.w})\n`+c.ind.map(([k,t])=>`  ${c.id}.${k} ${t}`).join('\n')).join('\n');
  return `You are a strict examiner for Part B of Pakistan's NSCT (National Skill Competency Test). A student had 30 minutes to write a 300-600 word prompt that would make an AI assistant their technical partner for the scenario below. Score ONLY the student's prompt, not what an AI would answer.

CREDITING RULES
1. Credit an indicator only if the student's own words ask for it or state it. Scenario text copied without being turned into a request earns nothing.
2. Name-dropping tools or buzzwords without a purpose tied to the scenario counts as absent.
3. Level 4 requires no significant technical error in that criterion; a clear error caps it at level 3.
4. Length is not rewarded.

INDICATORS
${crit}

LEVEL RULES (marks = weight x level / 4)
C1: L4 = 4+ indicators incl. C1.b and C1.c; L3 = 3+ incl. C1.b; L2 = 2; L1 = 1; L0 = none.
C2: L4 = 5+ incl. C2.b and C2.c; L3 = 4 incl. C2.b or C2.c; L2 = 2-3; L1 = 1; L0 = none.
C3: L4 = 6+ incl. C3.c, C3.d and C3.e; L3 = 4-5 incl. C3.c and one of C3.d/C3.e; L2 = 2-3; L1 = 1; L0 = none.
C4: L4 = 5+ incl. C4.c; L3 = 4 incl. C4.c; L2 = 2-3; L1 = 1 or tool names only; L0 = none.
C5: L4 = all 5; L3 = 4; L2 = 3; L1 = 1-2; L0 = none.
If the count meets a level but a required indicator is missing, award the next level down.
Bands: 80-100 Distinguished, 65-79 Proficient, 50-64 Competent, 0-49 Not yet competent.

SCENARIO
${sc.s.trim()}

STUDENT PROMPT (${(text.match(/\S+/g)||[]).length} words)
"""
${text.trim()}
"""

Work criterion by criterion. For every indicator decide present/absent and quote the exact words that earn it (empty if absent). Then apply the level rules exactly. Reply with strict JSON only:
{"criteria":[{"id":"C1","indicators":[{"id":"C1.a","present":true,"evidence":"..."}],"level":0,"marks":0,"note":"one sentence"}],"total":0,"band":"...","top3_improvements":["...","...","..."]}`;
}
};
