# StudioNomad 3.0 — Product Flow v1

> Product identity:
> **StudioNomad 3.0 = AI Pin-up Board System**
>
> This is not a rendering-first app.
> This is not a generic chatbot.
> This is a workflow that turns messy early-stage design input into 2–3 clear, review-ready direction boards.

---

## 1. Core product promise

A small architecture / interior / design studio starts with:
- messy brief
- scattered references
- vague style keywords
- fragmented client comments
- low team alignment

StudioNomad 3.0 helps them move from:

## messy input
to
## structured direction output

The value is:
- faster early-stage clarity
- stronger team alignment
- cleaner client discussion
- presentation-ready direction boards
- fewer wrong turns before production

---

## 2. Main product surfaces

## A. Pin-up Board
The main working and presentation surface.

This is where:
- brief is pinned
- references are clustered
- studio profile context sits in the background
- direction options are compared
- selected direction becomes presentation-ready

## B. Discussion Desk
The AI + human interaction surface.

This is where:
- user uploads material
- user asks questions
- AI asks follow-up questions
- AI explains differences
- AI suggests framing and trade-offs
- decisions get clarified

## C. Drawer
The saved context layer.

This is where:
- saved studio profiles live
- previous versions live
- reusable context can be reopened later

---

## 3. Main flow overview

### Step 0 — Enter workspace
User opens the workspace.

Default reading:
- left = Pin-up Board
- right = Discussion Desk

The experience should already feel like a design workspace, not a dashboard.

---

## 4. Profile flow

## Step 1 — Build or load studio context
User can:
- load an existing studio profile
- start from a seed profile
- create a new one from uploaded portfolio / references / notes

## Step 2 — Feed studio material
User adds:
- studio name
- project types
- region
- style keywords
- preferred materials / mood
- avoid styles
- presentation tone
- reference links / uploaded examples

## Step 3 — AI organizes profile
Core skills involved:
- `studio_profile_summarizer`
- `reference_clusterer`
- `board_curator`

Output on Pin-up Board:
- Studio Profile Board
- Style Modes
- Presentation tone / preferred review style
- Avoid list
- Working context summary

## Step 4 — Save profile
User reviews, adjusts, then saves the current studio profile.
It goes into Drawer and becomes reusable background context for future projects.

---

## 5. Project flow

## Step 5 — Start a new project
User creates a project and adds:
- project name
- project type
- location
- style keywords
- design priorities
- uploaded references
- optional notes from client / team
- optional base image / massing / early sketch

## Step 6 — AI interprets messy input
Core skills involved:
- `brief_interpreter`
- `reference_clusterer`
- `context_linker`

Output on Pin-up Board:
- Brief Board
- grouped reference board
- initial framing notes
- identified design tensions
- what must stay / what can move / what needs exploration

## Step 7 — Generate direction options
Core skill involved:
- `direction_framer`

The system outputs 2–3 real concept paths, not 3 versions of the same thing.

Each direction should include:
- concept title
- one-line concept statement
- key style words
- grouped reference logic
- AI summary
- pros
- trade-offs
- recommended use

Example logic:
- Option A = safer / more acceptable / more commercial
- Option B = balanced / strongest recommended path
- Option C = bolder / stronger identity / higher risk

## Step 8 — Compare and discuss
User and AI review options inside the same workspace.

Discussion Desk supports:
- asking why one option differs from another
- identifying trade-offs
- checking alignment with studio profile
- checking alignment with client needs
- clarifying recommendation

Pin-up Board supports:
- side-by-side option review
- pinning reasoning
- visual clustering
- making differences visible

## Step 9 — Select one direction
User selects one direction as the primary path.

The selected direction becomes:
- more focused
- more detailed
- more presentation-ready

## Step 10 — Refine for review / presentation
Secondary skills involved:
- `board_compare_helper`
- `annotation_helper`
- `presentation_packer`

The selected direction becomes:
- internal review mode
or
- client presentation mode

---

## 6. Optional plug-in flow

These are optional, not core identity.

Plug-in tools may be used after a direction exists:
- `massing_to_render`
- `angle_shift`
- `weather_shift`
- `style_transfer`
- `vision_analysis`

They are used for:
- quick visual validation
- atmosphere testing
- angle testing
- material / mood variation

They should appear as quick tools attached to the board, not as the main product story.

---

## 7. Discussion flow logic

The Discussion Desk should not behave like a generic support chat.

Its role is:
- gather inputs
- clarify ambiguity
- explain AI logic
- support comparison
- help pin decisions back to the board

Discussion should always feed back into the Pin-up Board.
The board is the visible memory of the project.

---

## 8. Working mode and presentation mode

The same workspace should support two reading modes.

## Working Mode
Shows:
- more notes
- more AI reasoning
- rougher board state
- hidden tensions / trade-offs
- internal context

## Presentation Mode
Shows:
- cleaner board
- selected content only
- stronger concept statement
- fewer distractions
- client-facing readability

---

## 9. MVP flow

The first demo should support this minimum path:

1. open workspace
2. add project info
3. upload references
4. generate grouped brief + references
5. generate 2–3 direction options
6. compare options
7. select one
8. show review / present-ready output

That is enough for v1.

---

## 10. One-line flow summary

StudioNomad 3.0 takes a studio from:
**messy brief and scattered references**
to
**2–3 clear, discussable, presentation-ready design directions**
inside one AI Pin-up Board workspace.
