# StudioNomad 3.0 — Product + UI + Implementation Combined Spec v1

> Purpose:
> give Codex one specific, executable spec for rebuilding StudioNomad 3.0
> without inventing a new frontend direction.

> Build rule:
> use the provided `frontend.html` as the visual source of truth for tone and shell direction,
> but simplify it, clean it up, and make it more systematic.

---

## 1. Final product decision

StudioNomad 3.0 is:

## an AI Pin-up Board System
for:
- 2-person small studios
- client-facing freelancers
- architecture / interior / small design practices

Its main job is:

## brief → direction board

It should turn:
- messy brief
- scattered references
- vague style keywords
- fragmented client comments
- studio context

into:
- 2–3 clear
- discussable
- review-ready
- presentation-ready
direction boards

This is **not** a rendering-first product.
This is **not** a dashboard.
This is **not** a generic chatbot.

---

## 2. Main UX principles

### Keep
- right-side `Discussion Desk`
- one shared `/workspace`
- Pin-up Board as the main working surface
- clean, minimal, refined tone
- structured free canvas
- board-aware AI copilot behavior

### Change
- remove weird oversized typography
- remove overly expressive floating randomness
- remove unclear panel roles
- remove dashboard feeling
- remove generic chat feeling
- make boards systematic
- make the workflow more linear and readable

### UI tone
The UI should feel:
- calm
- clean
- precise
- minimal
- architectural
- client-ready

The interface should be closer to:
- the cleanliness of `archrender-nomad-agent`

and should **not** drift into:
- concept-poster UI
- flashy AI app styling
- enterprise dashboard chrome

---

## 3. Main surfaces

## A. Left = Pin-up Board
This is the main workspace.

It should be:
- a structured free canvas
- zoomable
- spatial
- systematic
- board-based
- readable as one design working wall

It should **not** be:
- a generic whiteboard
- a random floating card field
- a form page

## B. Right = Discussion Desk
This is the main AI interaction surface.

It should:
- stay on the right
- remain the core discussion surface
- feel like an AI copilot desk, not a normal chat panel
- support action chips
- know which board and which workflow stage is active
- push outputs back onto the board

## C. Optional supporting surfaces
- Drawer for saved studio profile / reusable context
- Bottom Mode Bar for `Working / Present`
- Light Tool Rail only if needed

---

## 4. Board system

The system should start with these default broad boards:

### 1. `Brief Board`
Purpose:
- hold the project framing

Contents:
- project intent
- must keep
- must explore
- decision target
- key constraints

### 2. `Analysis Board`
Purpose:
- show AI interpretation of the brief and input

Contents:
- AI summary
- pattern reading
- tensions
- trade-offs
- safe vs bold observations

### 3. `Reference Board`
Purpose:
- show grouped references in a useful, discussable way

Contents:
- grouped references
- cluster labels
- mood / material / atmosphere logic
- short notes if needed

### 4. `Direction Board`
Purpose:
- display Option A / B / C

Each option must include:
- concept title
- concept statement
- key words
- grouped reference logic
- pros
- trade-offs
- recommendation framing
- one visual slot placeholder (sketch / render placeholder)

### `Studio Profile`
`Studio Profile` should exist,
but it should **not** dominate the main workspace by default.

Correct role:
- background context layer
- reusable studio memory
- expandable board or drawer content
- retrieval context for the AI copilot

It can be surfaced when needed,
but should not clutter the main linear workflow.

---

## 5. Board extensibility

The system should start with the four default boards above.

User can then add additional boards if needed.

For MVP, only allow these additional board types:
- `Custom Note Board`
- `Extra Reference Board`
- `Client Comment Board`
- `Sketch Board`

Do **not** allow unlimited arbitrary board types in v1.

The goal is:
- keep the system flexible
- but still controlled and systematic

---

## 6. Workflow structure

The workspace should follow a mostly linear flow.

## Final workflow order

`Studio Profile / Project Input → Brief → Analysis → References → Direction Options → Review / Present`

### How this should appear in UI
Even though the canvas is spatial,
the board order should still be visually legible.

Recommended spatial order:
- upper-left = Brief Board
- upper-middle / upper-right = Analysis Board
- lower-left = Reference Board
- middle-right / lower-right = Direction Board
- far right = Discussion Desk

This keeps:
- a free-canvas feeling
- but a linear reading order

---

## 7. Structured free canvas behavior

The board area should feel like a free canvas,
but it should be controlled.

### Required behaviors
- zoom in
- zoom out
- pan
- snapped board positions
- focus / expand board state
- readable board hierarchy

### Not required in MVP
- full arbitrary whiteboard behavior
- fully freeform object authoring
- infinite arbitrary sticky-note system
- complex multi-select whiteboard mechanics

### Correct target
This is:
## structured free canvas
not
## fully open whiteboard software

---

## 8. Discussion Desk specification

The Discussion Desk stays on the right.

Its role is:
## AI Copilot Desk

### It must do
- ask follow-up questions
- explain why one option differs from another
- clarify trade-offs
- suggest next step
- trigger structured actions
- send generated outputs back to the correct board

### It must know
- current workflow stage
- active board
- active option
- studio context
- active project context

### It must not become
- generic support chat
- passive conversation feed
- separate product inside the product

---

## 9. Action chips

The right-side desk should include these default action chips:

- `Summarize Brief`
- `Cluster References`
- `Frame 3 Directions`
- `Compare Options`
- `Make Client-Ready`
- `Pull from Studio Profile`
- `Turn into Mood Direction`

These action chips should be:
- visible
- contextual
- AI-focused
- mapped to real board actions

They should not be decorative.

---

## 10. Direction output rules

The three direction options must be truly distinct.

They should not be:
- the same idea with different pictures
- minor tone variations only

### Direction logic
#### Option A
- safer
- more commercial
- easier to accept

#### Option B
- balanced
- strongest recommended path
- best mix of acceptance and distinctiveness

#### Option C
- bolder
- more identity-driven
- higher personality / higher risk

Each option must include:
- title
- one-line statement
- keywords
- grouped references
- pros
- trade-offs
- visual slot placeholder

For MVP, the visual slot is:
- sketch placeholder
or
- render placeholder
but rendering is not the product’s core identity

---

## 11. RAG / retrieval scope

StudioNomad 3.0 should use retrieval,
but keep it narrow and practical.

### Retrieval layers

#### A. Studio context retrieval
- studio profile
- preferred materials
- mood
- avoid styles
- presentation tone
- saved style modes

#### B. Project context retrieval
- brief
- uploaded references
- project notes
- keywords
- location / type / priorities

#### C. Board-aware retrieval
- current board content
- grouped reference clusters
- active option
- pinned notes
- recent discussion

### Purpose of retrieval
- grounded analysis
- grounded option framing
- grounded comparison
- grounded client-ready language

### Not the goal
- giant general knowledge base
- broad search product
- cross-project intelligence platform in v1

---

## 12. Visual direction

Codex must simplify the visual system.

### Typography
Use:
- smaller
- calmer
- cleaner
- more controlled type scale

Do **not** use:
- oversized hero text
- overly dramatic editorial scale
- type that overwhelms the board system

### Visual rule
The interface should feel:
- functional
- minimal
- refined

The board system must be clearer than the current `studionomad_3_0`.

### Visual hierarchy
Priority order:
1. board system clarity
2. direction readability
3. discussion utility
4. visual atmosphere

Atmosphere should support clarity,
not overpower it.

---

## 13. Specific UI changes Codex must make

### A. Keep the right-side Discussion Desk
This is the strongest retained surface.
Preserve it as the primary AI interaction surface.

### B. Simplify top-level chrome
If top bar / tool rail / mode bar remain,
they must be lighter and quieter.

### C. Reduce text size
Current large text feeling should be reduced.
Panels should read like working surfaces,
not editorial posters.

### D. Make panels systematic
The UI must clearly show:
- where brief is
- where analysis is
- where references are
- where directions / sketches are

No more ambiguous floating content groups.

### E. Build real snapped board positioning
The board surface must no longer feel like random cards on a page.
Each default board should have a clear snapped home position.

### F. Make the canvas free but structured
Users should feel spatial freedom,
but still understand the workflow immediately.

### G. Keep room for user-added boards
Additional boards should fit into the same snapped logic,
not break the layout system.

---

## 14. Implementation architecture

Build from scratch if needed,
but preserve the product essence.

### Main route
- `/workspace`

### Main components
- `WorkspaceShell`
- `PinupBoard`
- `DiscussionDesk`
- `Drawer`
- `BottomModeBar`
- `ToolRail` (optional lightweight version)

### Board components
- `BriefBoard`
- `AnalysisBoard`
- `ReferenceBoard`
- `DirectionBoard`
- `StudioProfilePanel` or `StudioProfileDrawerView`
- `CustomBoard`

### State layers
- `workspace-ui-state`
- `profile-state`
- `project-state`
- `discussion-state`
- `tool-job-state`

### Service layers
- `profile-service`
- `brief-service`
- `reference-service`
- `direction-service`
- `discussion-service`
- `presentation-service`
- `retrieval-service`
- `tool-service`

---

## 15. Build order

### Phase 1 — Shell reset
Build:
- `/workspace`
- shell
- left board field
- right discussion desk
- snapped board system
- zoom / pan
- cleaner typography
- calmer visual hierarchy

### Phase 2 — Board system
Build:
- Brief Board
- Analysis Board
- Reference Board
- Direction Board
- user-added custom boards

### Phase 3 — Retrieval and input
Build:
- studio profile loading
- project input
- reference upload
- brief parsing
- reference grouping
- board-aware retrieval

### Phase 4 — Direction workflow
Build:
- Option A / B / C generation
- comparison logic
- recommendation framing
- board pinning
- discussion-desk follow-up actions

### Phase 5 — Review / Present mode
Build:
- working mode
- present mode
- client-ready board reading
- stable demo flow

### Phase 6 — optional plug-ins later
Only after the above:
- rendering plug-ins
- angle shift
- weather shift
- style transfer
- vision analysis

---

## 16. What must NOT happen again

Do not let the rebuild drift into:
- dashboard layout
- giant shell state dump
- generic chat product
- random floating panel system
- form-heavy workflow
- rendering-first identity
- oversized text-led concept UI

---

## 17. Final Codex brief

Build StudioNomad 3.0 as a clean, minimal AI Pin-up Board System for small studios and client-facing freelancers. Keep the right-side Discussion Desk as the main AI copilot surface. Rebuild the left side as a structured free canvas with four default boards—Brief, Analysis, Reference, and Direction—and allow a limited set of additional user-created boards. Make the overall workflow legible and mostly linear: Studio Profile / Project Input → Brief → Analysis → References → Direction Options → Review / Present. Use smaller, calmer typography and a more systematic board layout than the current `studionomad_3_0`. Use `frontend.html` as the visual source of truth in spirit, but simplify it. Do not invent a new frontend concept, do not revert to dashboard UI, and do not make rendering features the product identity.
