# StudioNomad 3.0 — MVP Decision and Build Plan

> Purpose:
> lock the MVP direction before asking Codex to build.

---

## 1. Final MVP decision

### Primary user
- 2-person small studio
- client-facing freelancer

This means the product should optimize for:
- speed
- clarity
- presentation readiness
- low setup friction
- direct client discussion use

It should **not** optimize first for:
- enterprise collaboration
- deep admin controls
- large-team workflow management

---

## 2. Core job-to-be-done

## brief → direction board

StudioNomad 3.0 is for turning:
- messy brief
- scattered references
- vague style keywords
- fragmented client comments
- studio context

into:

- 2–3 clear, discussable, presentation-ready direction boards

This is the main job.
Not rendering first.
Not project management.
Not generic AI chat.

---

## 3. Product identity

StudioNomad 3.0 should be described as:

## AI Pin-up Board System
for architecture / interior / small design studio workflows.

Alternative phrase:
## AI Direction Board Copilot

Main value:
- architect-grade clarity
- team alignment
- faster early-stage decisions
- client-ready board without rebuilding the work in PowerPoint

---

## 4. RAG scope

Yes, StudioNomad 3.0 should include RAG,
but not as a giant general knowledge system.

The correct scope is:

## board-aware retrieval

The AI should retrieve from:

### A. Studio context
- saved studio profile
- preferred materials / mood
- avoid styles
- presentation tone
- style modes

### B. Project context
- project brief
- uploaded references
- notes
- keywords
- location / type / priorities

### C. Active board context
- current board content
- grouped references
- active option
- pinned notes
- recent discussion

The purpose of retrieval is:
- grounded direction framing
- grounded comparison
- grounded explanation

Not “search everything”.
Not large-scale knowledge retrieval first.

---

## 5. Canvas scope

The product should support:

- zoom in
- zoom out
- spatial board placement
- snapped panel positions

But it should **not** try to become a full generic whiteboard engine in v1.

Correct target:

## structured free canvas

That means:
- visually feels like free canvas
- supports zoom and spatial reading
- boards can snap into intentional positions
- board hierarchy is systematic
- not every object is arbitrary

This is closer to:
- architectural pin-up wall
than
- fully open Miro clone

---

## 6. Discussion Desk role

The right-side desk is not a normal chat panel.

Its role is:

## AI copilot desk

It should:
- ask follow-up questions
- explain logic
- compare options
- clarify trade-offs
- suggest next action
- push useful outputs back onto the board

It should be:
- AI-focused
- board-aware
- context-aware

It should **not** be:
- generic support chat
- passive conversation feed
- standard messaging UI

---

## 7. Main surfaces for MVP

The MVP should use:

### Left = Pin-up Board
With these systematic boards:
- Brief Board
- Analysis Board
- Reference Board
- Direction Board

### Right = Discussion Desk
AI copilot surface

Optional:
- Drawer for saved studio profile / reusable context
- Bottom mode bar for working / present switch

---

## 8. Board system for MVP

### Brief Board
Contains:
- project intent
- must keep
- must explore
- decision target
- key constraints

### Analysis Board
Contains:
- AI summary
- pattern reading
- tensions
- trade-offs
- safe vs bold observations

### Reference Board
Contains:
- grouped references
- cluster labels
- mood / material / atmosphere logic
- notes if needed

### Direction Board
Contains:
- Option A / B / C
- title
- concept statement
- key words
- grouped reference logic
- pros
- trade-offs
- recommendation framing

---

## 9. 3–4 week build priority

## Week 1 — Shell and interaction foundation
Build:
- `/workspace`
- WorkspaceShell
- Pin-up Board
- Discussion Desk
- zoom / pan
- snapped board positioning
- basic board system skeleton

Goal:
- clean UI foundation
- no weird oversized typography
- clearer than current `studionomad_3_0`
- structurally closer to `archrender-nomad-agent` clarity
- but with stronger free canvas behavior

---

## Week 2 — Input and retrieval layer
Build:
- studio profile input / loading
- project input
- reference upload
- brief parsing
- reference grouping
- board-aware retrieval layer

Goal:
- user can feed real messy project material into the system

---

## Week 3 — Direction generation workflow
Build:
- generate Option A / B / C
- make options truly distinct
- write concept title / statement / key words
- write pros / trade-offs
- pin options onto Direction Board
- desk can discuss differences

Goal:
- first meaningful end-to-end flow works

---

## Week 4 — Presentation mode and stabilization
Build:
- working mode
- presentation mode
- cleaner board reading for client
- storage / fallback stabilization
- error handling
- action guard
- bug cleanup

Goal:
- board can be shown directly to client
- no need to rebuild as PowerPoint
- workflow is stable enough for demo / pilot use

---

## 10. Things NOT to build in MVP

Do not build first:
- full render engine
- advanced style transfer suite
- many export formats
- enterprise permission system
- giant multi-page product
- full whiteboard engine
- massive database logic
- large-scale cross-project knowledge system

These can come later.

---

## 11. UI direction rule

Use the provided `frontend.html` as the visual source of truth,
but improve it with these constraints:

- smaller and calmer typography
- clearer board system
- true snapped panel behavior
- free-canvas feeling with structure
- cleaner panel ontology
- less weird floating randomness
- more systematic board roles

Reference direction may borrow from:
- `archrender-nomad-agent` for shell clarity
- Lovart / 星流 for free canvas interaction language

But do **not** blindly copy either one.

---

## 12. Codex build rule

Tell Codex:

- build from scratch
- preserve the product essence
- follow `frontend.html`
- do not invent a new frontend concept
- do not revert to dashboard layout
- do not start from rendering tools
- start from shell + boards + desk + retrieval + directions

---

## 13. Definition of MVP success

The MVP is successful if:

1. a small studio or freelancer can input a messy brief and references
2. the system organizes them into clear boards
3. the system generates 2–3 clear direction options
4. the user can compare and discuss options in one workspace
5. the selected board can be shown directly to client
6. the experience feels like an AI pin-up board, not a dashboard or generic chatbot

---

## 14. Final one-paragraph brief

StudioNomad 3.0 should be built as an AI Pin-up Board System for 2-person small studios and client-facing freelancers. Its main job is to turn messy brief, references, and studio context into 2–3 clear, discussable, presentation-ready direction boards. The MVP should use a structured free canvas with zoom, spatial board placement, and snapped panels, plus a board-aware AI copilot desk on the right. The first 3–4 weeks should focus on shell, boards, retrieval, direction generation, and presentation readiness — not rendering features or enterprise complexity.
