# StudioNomad 3.0 — Implementation Plan v1

> Goal:
> rebuild from a cleaner foundation,
> while preserving the real essence of the current repo.

> Important:
> Codex will receive the new `frontend.html` as the visual source of truth.
> The implementation must follow that frontend direction and should not invent a different UI concept.

---

## 1. Build principle

This is a **clean rebuild of shell + architecture**,
not a reinvention of the product.

Keep:
- product metaphor
- core flows
- core entities
- core AI skills
- core service responsibilities

Rebuild:
- frontend shell
- component architecture
- board system
- discussion desk
- state boundaries
- service boundaries

---

## 2. Source of truth hierarchy

### Source 1 — `frontend.html`
This defines:
- layout
- visual rhythm
- left Pin-up Board / right Discussion Desk relationship
- editorial tone
- fillet geometry
- floating mode bar
- overall presentation surface quality

### Source 2 — design direction (`DESIGN.md`)
This defines:
- calm editorial tone
- warm neutral palette
- tonal layering
- no-line rule
- soft fillet corners
- anti-dashboard visual language

### Source 3 — Essence Extraction
This defines:
- which flows to keep
- which entities to keep
- which failure patterns to avoid

### Source 4 — current repo logic
This defines:
- what behavior already exists
- what backend/service logic can be reused or extracted

---

## 3. Recommended architecture

## Frontend structure
Build around one route:

- `/workspace`

Inside it:

- `WorkspaceShell`
- `PinupBoard`
- `DiscussionDesk`
- `Drawer`
- `BottomModeBar`
- `ToolRail`
- `BoardFocusView` (optional but recommended)

Do not rebuild as multiple unrelated pages.

## State structure
Separate state into clear layers:

### A. Workspace UI state
- current mode
- board focus state
- drawer open state
- selected direction
- presentation mode vs working mode

### B. Profile state
- current profile
- saved profile
- draft profile
- profile status

### C. Project state
- project brief
- references
- grouped references
- directions
- selected direction
- presentation output

### D. Discussion state
- message history
- active board
- active topic
- quick actions
- uploads / attachments

### E. Tool / job state
- loading
- in-flight action
- errors
- fallback state

---

## 4. Service layer plan

Do not let `WorkspaceShell` become a giant state dump again.

Create explicit service or domain modules such as:

### `profile-service`
- load seed profile
- load saved profile
- save profile
- reset profile
- compare profile versions

### `brief-service`
- interpret brief
- normalize project input
- extract priorities and tensions

### `reference-service`
- upload references
- cluster references
- label groups
- connect references to options

### `direction-service`
- generate 2–3 directions
- compare directions
- select direction
- refine selected

### `discussion-service`
- send message
- maintain mode-specific discussion context
- attach messages to boards / options
- keep conversation grounded in active board

### `presentation-service`
- convert selected direction into review-ready board
- convert selected direction into client-ready board

### `tool-service` (plug-ins)
- massing to render
- angle shift
- weather shift
- style transfer
- vision analysis

---

## 5. Component plan

## A. `WorkspaceShell`
Responsibilities:
- overall page composition
- connect board and desk
- mode switching
- orchestrate domain state
- not hold too much business logic

## B. `PinupBoard`
Responsibilities:
- render boards
- manage board hierarchy
- manage visual grouping
- support focus / expand states
- support working mode / presentation mode

Core boards to implement first:
- Brief Board
- Studio Profile Board
- Reference Board
- Direction Board

## C. `DiscussionDesk`
Responsibilities:
- structured AI + human discussion
- uploads
- quick actions
- follow-up questions
- contextual notes
- not generic chat UI

## D. `Drawer`
Responsibilities:
- current profile
- saved versions
- reopen saved context
- compare versions later

## E. `BottomModeBar`
Responsibilities:
- switch between layout / annotate / present
- should remain lightweight and visual

---

## 6. Build phases

## Phase 1 — Essence freeze
Before coding:
- freeze product metaphor
- freeze core flows
- freeze core entities
- freeze core skills
- freeze bug / failure guardrails

Deliverable:
- one markdown summary used as Codex build brief

## Phase 2 — Frontend shell rebuild
Build from scratch:
- `/workspace`
- shell
- layout
- tool rail
- bottom mode bar
- right discussion desk
- left pin-up board field

Deliverable:
- static but usable shell matching `frontend.html`

## Phase 3 — Board system
Implement core boards:
- Studio Profile Board
- Brief Board
- Reference Board
- Direction Board

Start with:
- one real board depth example
- recommended first = `Brief Board`

Deliverable:
- board system with editable but board-first UI

## Phase 4 — Service extraction
Connect clean service modules:
- profile
- brief
- references
- directions
- discussion
- presentation

Deliverable:
- behavior works without giant shell logic

## Phase 5 — Direction generation workflow
Implement:
- input capture
- brief interpretation
- reference clustering
- 2–3 direction output
- option comparison
- selected direction flow

Deliverable:
- first end-to-end demo path works

## Phase 6 — Presentation layer
Implement:
- working mode
- presentation mode
- cleaner selected direction output
- presentation-ready board view

Deliverable:
- demo can be shown to client

## Phase 7 — Plug-in tools
Only after the above:
- massing to render
- angle shift
- weather shift
- style transfer
- vision analysis

Deliverable:
- optional visual validation tools

---

## 7. Bugs and failure prevention plan

The rebuild should explicitly avoid previous failure patterns.

### Prevent split identity
Use one identity only:
**AI Pin-up Board System**

### Prevent giant shell problem
Keep logic out of one giant component.
Use service modules and focused state domains.

### Prevent form drift
Boards first, forms second.
Editing should support boards, not replace them.

### Prevent generic chat drift
Discussion Desk must remain a design discussion surface.

### Prevent local storage parsing failures
Centralize storage helpers:
- safe parse
- safe defaults
- versioning
- validation

### Prevent duplicate action triggers
Use one action dispatcher or queue.
No scattered one-off in-flight guards.

### Prevent invalid project states
Model explicit states:
- no brief
- no references
- no directions
- no selected direction
- no saved profile
- AI fallback mode

### Prevent stale route / selection mismatch
Keep one source of truth for:
- current mode
- active board
- selected direction

---

## 8. Suggested repository structure for rebuild

```txt
app/
  workspace/
    page.tsx
    components/
      WorkspaceShell.tsx
      PinupBoard.tsx
      DiscussionDesk.tsx
      Drawer.tsx
      BottomModeBar.tsx
      ToolRail.tsx
      boards/
        BriefBoard.tsx
        StudioProfileBoard.tsx
        ReferenceBoard.tsx
        DirectionBoard.tsx
      views/
        WorkingView.tsx
        PresentationView.tsx

lib/
  services/
    profile-service.ts
    brief-service.ts
    reference-service.ts
    direction-service.ts
    discussion-service.ts
    presentation-service.ts
    tool-service.ts

  state/
    workspace-state.ts
    profile-state.ts
    project-state.ts
    discussion-state.ts

  types/
    workspace.ts
    profile.ts
    project.ts
    directions.ts
    discussion.ts
```

This is a directional structure, not a rigid mandate.

---

## 9. What Codex must NOT do

- do not invent a new frontend language
- do not replace the attached `frontend.html` concept
- do not fall back to a dashboard layout
- do not build many pages first
- do not start from plug-in rendering tools
- do not pack all state back into one shell component
- do not make the board form-heavy again

---

## 10. Definition of done

The rebuild is successful if:

1. the new app follows the provided `frontend.html` direction
2. `/workspace` is the single main product shell
3. Pin-up Board is clearly the hero surface
4. Discussion Desk is clearly the main interaction surface
5. users can go from messy input to 2–3 direction options
6. one selected direction can be shown in review/presentation mode
7. the implementation is cleaner than the previous repo structure
8. the previous failure patterns are actively prevented

---

## 11. Final implementation summary

Build StudioNomad 3.0 from a clean shell using the provided `frontend.html` as the visual source of truth. Keep the product essence—Pin-up Board, Discussion Desk, Drawer, profile mode, project mode, and the messy-input-to-clear-directions workflow—but rebuild the frontend architecture and service boundaries so the system is cleaner, calmer, and easier to extend. Do not start from rendering features. Start from the board, the desk, the brief, the references, and the direction options.
