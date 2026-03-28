# StudioNomad 3.0 — Lovart-Style Rebuild Implementation Plan

> Purpose:
> give one execution-grade markdown spec for rebuilding StudioNomad into a Lovart-shaped product,
> with PM workflow, agent workstreams, frontend testing via Playwright, and explicit verification gates.

> Build rule:
> preserve StudioNomad's workflow essence,
> but rebuild the product shape around:
> homepage onboarding + persistent agent canvas + session-backed backend.

> PM operating rule:
> work must be executed systematically by phase,
> each phase must have:
> - clear task owner
> - output artifact
> - verification steps
> - PM sign-off gate
>
> If external APIs, credentials, or service contracts are required,
> stop and ask the user before continuing that integration step.

---

## 1. Final product decision

StudioNomad 3.0 should become:

## an AI design session system

with:
- public onboarding on `/`
- agent workspace on `/canvas`
- persistent project sessions
- chat-first orchestration
- canvas-native outputs

It should feel structurally similar to Lovart,
but it must remain a safe adaptation:

- keep the interaction model
- keep the product logic shape
- do not copy branding
- do not copy distinct copywriting
- do not copy exact visual identity

---

## 2. Core product job

StudioNomad should turn:

- messy brief
- scattered references
- style keywords
- client comments
- studio memory

into:

- structured design thinking
- grouped references
- 2–3 clear directions
- editable concept artifacts on canvas
- presentation-ready output

The core job is no longer:

## brief -> static direction board

It becomes:

## brief -> session -> artifacts -> direction -> presentation

---

## 3. Current repo baseline

Current repo shape:

- Next 15 app
- `/` redirects to `/workspace`
- board-based demo shell
- mock services in `lib/services/*`
- demo data in `lib/demo/demo-workspace.ts`
- no real persistence
- no app API surface
- Vitest unit tests only
- no first-class Playwright setup yet

Relevant current files:

- `app/page.tsx`
- `app/workspace/components/WorkspaceShell.tsx`
- `app/workspace/components/useWorkspaceController.ts`
- `lib/demo/demo-workspace.ts`
- `lib/services/*`
- `lib/types/*`

This means the rebuild should reuse:

- domain ideas
- some state shapes
- some service responsibilities

but should replace:

- board-first shell
- in-memory-only session logic
- board-specific orchestration model

---

## 4. Final product surfaces

### A. Home page on `/`

Purpose:

- explain value
- preview the agent workflow
- create or enter a session
- route into `/canvas`

Required sections:

1. sticky top nav
2. hero with rotating outcome headline
3. mini-canvas product demo
4. feature sections
5. final CTA

Required nav items:

- Home
- Pricing
- News
- Theme
- CTA

Required feature block order:

1. agentic intelligence
2. precise editing
3. consistency
4. editable text
5. visual insight / references
6. feature summary grid
7. final CTA

### B. Canvas page on `/canvas`

Purpose:

- hold the full project session
- allow chat-driven and direct-manipulation workflows
- persist all progress

Main layout:

- left tool rail
- top bar
- center infinite canvas
- right agent panel

Left rail tools:

- select
- hand
- mark
- add frame
- add text
- add note
- upload
- search
- quick actions

Top bar controls:

- session/project switcher
- title
- lead direction state
- model selector
- Fast / Thinking mode
- export/share

Right panel:

- thread
- composer
- uploads
- references/search
- active run state
- follow-up chips
- pinned context

Canvas behavior:

- pan
- zoom
- drag
- resize
- select
- context toolbar
- quick edit via keyboard

Selection toolbar v1:

- refine
- edit text
- edit selected element
- duplicate
- convert to note
- delete
- focus in thread

### C. Redirects

- `/workspace` -> `/canvas`
- `/home` -> `/`

---

## 5. Workflow mapping from current StudioNomad

Map current domain concepts into session-native artifacts:

- `brief` -> brief artifact
- `analysis` -> insight artifact
- `references` -> reference frames
- `directions` -> concept frames
- `presentation` -> presentation artifact / export summary
- `discussion` -> persistent thread

The new primary runtime concepts are:

- session
- thread
- canvas document
- artifact
- run job
- lead direction
- selected context

Do not keep `activeBoard` as the primary product abstraction.

---

## 6. Frontend architecture plan

### A. Route structure

- `app/page.tsx`
- `app/canvas/page.tsx`
- `app/api/...`

Optional route grouping:

- `app/(marketing)/...`
- `app/(workspace)/canvas/...`

### B. Component structure

Home page:

- `MarketingShell`
- `MarketingTopNav`
- `HeroHeadline`
- `HeroCanvasPreview`
- `FeatureSection`
- `MarketingFooterCTA`

Canvas page:

- `CanvasShell`
- `CanvasTopBar`
- `CanvasToolRail`
- `CanvasViewport`
- `CanvasNodeRenderer`
- `CanvasSelectionToolbar`
- `AgentPanel`
- `AgentThread`
- `AgentComposer`
- `UploadPanel`
- `SearchPanel`
- `QuickEditPopover`
- `SessionSwitcher`

### C. State model

Replace board-specific state with:

#### `sessionUiState`
- activeSessionId
- activeMode
- activeModel
- executionSpeed
- leftTool
- rightPanelState

#### `canvasUiState`
- viewport
- selectedNodeIds
- focusedNodeId
- quickEditOpen
- markMode

#### `threadUiState`
- draftMessage
- pinnedContextIds
- activeRunId

#### `sessionDataState`
- session metadata
- artifacts
- thread
- canvas document
- uploads
- search results

---

## 7. Backend architecture plan

Backend will live in the same repo first.
Use Next route handlers as the application API layer.

### Required backend services

#### `session service`
- create session
- load session
- update session
- rename session
- set lead direction

#### `thread service`
- store messages
- store mentions
- store citations
- store attachment associations

#### `canvas service`
- persist nodes
- persist transforms
- persist z-order
- persist selection-relevant metadata

#### `artifact service`
- brief artifact
- analysis artifact
- reference artifacts
- direction artifacts
- presentation artifacts
- export artifacts

#### `context assembler`
- merge current message
- selected nodes
- pinned context
- lead direction
- brief
- uploads
- references
- thread history

#### `planner`
- classify prompt intent
- choose tool chain
- decide mutation vs non-mutation

#### `tool runners`
- brief interpretation
- reference search
- reference clustering
- direction generation
- direction comparison
- presentation preparation
- targeted edit

#### `job service`
- create run
- update run status
- store result summary
- store error summary

#### `storage service`
- uploaded file metadata
- generated file metadata
- URLs / paths

---

## 8. Public API plan

### Session APIs

- `POST /api/sessions`
- `GET /api/sessions/:id`
- `PATCH /api/sessions/:id`

### Thread APIs

- `GET /api/sessions/:id/messages`
- `POST /api/sessions/:id/messages`

### Canvas APIs

- `GET /api/sessions/:id/canvas`
- `PATCH /api/sessions/:id/canvas`

### Upload / search APIs

- `POST /api/sessions/:id/uploads`
- `POST /api/sessions/:id/search`

### Run APIs

- `POST /api/sessions/:id/runs`
- `GET /api/runs/:id`

### Preferences APIs

- `PATCH /api/sessions/:id/preferences`

### Export APIs

- `POST /api/sessions/:id/exports`

---

## 9. Data model plan

### `sessions`

- `id`
- `title`
- `status`
- `project_type`
- `summary`
- `lead_direction_id`
- `created_at`
- `updated_at`

### `messages`

- `id`
- `session_id`
- `role`
- `content`
- `context_json`
- `run_id`
- `created_at`

### `canvas_nodes`

- `id`
- `session_id`
- `type`
- `title`
- `content_json`
- `x`
- `y`
- `width`
- `height`
- `z_index`
- `rotation`
- `parent_id`
- `source_artifact_id`
- `created_at`
- `updated_at`

### `artifacts`

- `id`
- `session_id`
- `type`
- `status`
- `title`
- `payload_json`
- `source_run_id`
- `created_at`
- `updated_at`

### `uploads`

- `id`
- `session_id`
- `file_name`
- `mime_type`
- `storage_url`
- `metadata_json`
- `created_at`

### `runs`

- `id`
- `session_id`
- `trigger_message_id`
- `mode`
- `planner_summary`
- `status`
- `result_summary`
- `error_message`
- `created_at`
- `updated_at`

### `search_results`

- `id`
- `session_id`
- `query`
- `result_json`
- `created_at`

---

## 10. Agent behavior rules

### Context priority

For every run, context priority must be:

1. selected canvas nodes
2. explicitly pinned or mentioned context
3. latest user message
4. lead direction
5. brief
6. uploads
7. reference/search results
8. thread history

### Planner intents

Planner must classify into:

- brief clarification
- analysis generation
- reference search
- reference clustering
- direction generation
- direction comparison
- presentation prep
- targeted edit
- general chat

### Mutation rules

- general chat does not mutate canvas by default
- targeted edit mutates only selected or explicitly referenced assets
- direction generation creates new artifacts
- presentation prep reads from lead direction

---

## 11. PM execution model

The PM is responsible for:

- sequencing phases
- assigning workstreams
- checking dependencies
- validating outputs
- blocking merges until verification passes

Every phase must follow this pattern:

1. define scope
2. assign workstream owner
3. execute
4. run verification
5. PM review
6. sign-off or return for fixes

PM must not skip verification.
PM must not assume external APIs exist.
PM must ask the user when API access is required.

---

## 12. Agent workstreams

These workstreams can be executed systematically by separate agents or sequentially by one agent under PM control.

### Workstream A — Product shell

Owner:
- frontend agent

Scope:
- `/`
- `/canvas`
- redirects
- shell layout

Outputs:
- route structure
- top nav
- hero
- canvas shell

Verification:
- routes render
- layout stable at desktop sizes
- redirects correct

PM sign-off:
- shell complete
- no broken route transitions

### Workstream B — Session and persistence

Owner:
- backend/data agent

Scope:
- persistence setup
- schema
- session loading/saving
- canvas storage
- message storage

Outputs:
- persistence layer
- API skeleton
- load/save flows

Verification:
- session persists after refresh
- thread persists
- canvas nodes persist

PM sign-off:
- persistence proven in manual flow

### Workstream C — Agent orchestration

Owner:
- backend/logic agent

Scope:
- planner
- context assembly
- tool runner contracts
- run jobs

Outputs:
- prompt -> run -> reply pipeline
- artifact creation logic

Verification:
- prompt creates run
- run returns structured result
- artifact appears in session

PM sign-off:
- all tool paths tested

### Workstream D — Canvas interaction

Owner:
- frontend interaction agent

Scope:
- pan
- zoom
- selection
- drag
- resize
- quick edit
- selection toolbar

Outputs:
- interactive canvas behaviors

Verification:
- canvas interactions work with keyboard/mouse
- selected asset actions are scoped correctly

PM sign-off:
- no broken interaction path

### Workstream E — QA and Playwright

Owner:
- QA / test agent

Scope:
- Playwright setup
- e2e coverage
- smoke tests
- regression tests

Outputs:
- Playwright config
- e2e tests
- test scripts

Verification:
- tests run locally
- critical journeys pass

PM sign-off:
- test report reviewed

---

## 13. Phase-by-phase delivery plan

### Phase 1 — foundation

Tasks:

- create `/`
- create `/canvas`
- add redirects
- define domain types
- define API route skeletons
- define persistence approach

Dependencies:

- none

Verification:

- app routes resolve
- type structure compiles

PM sign-off gate:

- route structure approved

### Phase 2 — homepage rebuild

Tasks:

- build nav
- build hero
- build mini-canvas preview
- build feature sections
- wire CTA into session creation

Dependencies:

- phase 1 complete

Verification:

- homepage complete
- CTA path works

PM sign-off gate:

- homepage structurally matches plan

### Phase 3 — canvas shell

Tasks:

- top bar
- left rail
- right panel
- viewport shell
- placeholder node rendering

Dependencies:

- phase 1 complete

Verification:

- shell renders
- desktop layout stable

PM sign-off gate:

- shell approved before logic layering

### Phase 4 — persistence

Tasks:

- session load/save
- message load/save
- canvas load/save
- artifact load/save

Dependencies:

- phase 1
- phase 3 shell

Verification:

- refresh retains session

PM sign-off gate:

- persistence proven by test

### Phase 5 — orchestration

Tasks:

- planner
- context assembly
- run service
- reply pipeline
- artifact creation

Dependencies:

- persistence complete

Verification:

- prompt path works end to end

PM sign-off gate:

- one prompt creates durable results

### Phase 6 — StudioNomad tools

Tasks:

- brief interpretation
- reference search/cluster
- direction generation
- presentation prep
- targeted edit

Dependencies:

- orchestration complete

Verification:

- all tool paths return expected artifact types

PM sign-off gate:

- workflow covers full StudioNomad flow

### Phase 7 — polish and regression

Tasks:

- quick edit
- mark mode
- error states
- loading states
- keyboard shortcuts
- export flow
- Playwright regression suite

Dependencies:

- previous phases complete

Verification:

- e2e suite green

PM sign-off gate:

- release candidate approved

---

## 14. External API dependency protocol

The PM must ask the user before implementing any external dependency that is not already available in the repo.

Examples:

- model API
- search API
- image generation API
- storage API
- auth provider
- billing provider

When this happens, the PM must stop and ask:

- which API/provider to use
- whether keys are already available
- whether a mock implementation should be used first

The PM must not silently invent production API contracts if the repo does not already define them.

---

## 15. Playwright frontend test plan

Playwright is required for frontend verification.

### Setup tasks

- add `@playwright/test` as a first-class dev dependency
- add `playwright.config.ts`
- add `tests/e2e/`
- add scripts:
  - `test:e2e`
  - `test:e2e:ui`
  - `test:e2e:headed`

### Required Playwright coverage

#### A. homepage smoke

- `/` loads
- nav renders
- hero headline renders
- CTA visible
- feature sections visible

#### B. homepage CTA journey

- click CTA
- create or enter session
- land in `/canvas`
- canvas shell visible

#### C. canvas shell smoke

- left rail visible
- top bar visible
- right panel visible
- viewport visible

#### D. prompt-to-artifact journey

- send prompt
- run status appears
- reply appears
- at least one artifact appears on canvas

#### E. persistence journey

- create or mutate content
- refresh
- session state remains

#### F. direction selection journey

- create directions
- select lead direction
- verify lead direction reflected in UI

#### G. quick edit journey

- select node
- trigger quick edit
- submit scoped edit
- verify only targeted node changes

#### H. responsive homepage

- mobile viewport
- homepage remains usable

#### I. canvas mobile degradation

- mobile viewport
- graceful fallback or blocked state
- no broken desktop overflow experience

### Playwright output expectations

Every major phase should produce:

- passing Playwright smoke tests
- screenshots for failure cases when relevant
- PM review of failed vs passed paths

---

## 16. PM acceptance checklist

The PM should not mark work complete until all of these are true:

- code compiles
- relevant unit tests pass
- relevant Playwright tests pass
- manual flow matches expected product behavior
- no skipped dependency gate
- no unverified API assumption
- no critical regression in existing flow

If any item fails,
the PM returns the task for fixes instead of advancing.

---

## 17. Definition of done

The rebuild is done when:

- user lands on `/`
- understands the product
- starts a StudioNomad session
- enters `/canvas`
- prompts the agent
- receives persistent artifacts
- edits artifacts through chat and selection
- selects a lead direction
- prepares presentation output
- refreshes without losing state
- critical frontend paths pass Playwright

---

## 18. Immediate next execution order

When implementation begins, the PM should drive this exact sequence:

1. Phase 1 foundation
2. Phase 2 homepage
3. Phase 3 canvas shell
4. Phase 4 persistence
5. Phase 5 orchestration
6. Ask user for API details if external integrations are needed
7. Phase 6 StudioNomad tools
8. Phase 7 polish and Playwright regression

This sequence must not be skipped or reordered without a clear dependency reason.

