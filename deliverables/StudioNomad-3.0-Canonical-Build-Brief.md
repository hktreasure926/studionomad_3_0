# StudioNomad 3.0 Canonical Build Brief

## Product Identity

StudioNomad 3.0 is an `AI Pin-up Board System` for architecture, interior, and small design studio workflows.

It is not:

- a render-first app
- a generic chatbot
- a dashboard
- a PM tool
- a broad studio OS

Its job is to turn messy early-stage design input into `2–3 clear, review-ready direction boards`.

## Main Promise

The product should help users:

- clarify vague briefs
- structure scattered references
- compare distinct concept paths
- align internal team thinking
- produce presentation-ready direction boards

The board is the system memory.
The Discussion Desk is the interaction surface.
Important reasoning should resolve back into the board.

## Required Product Surfaces

StudioNomad 3.0 must ship as one shared `/workspace` experience.

Required surfaces:

- `Pin-up Board`
- `Discussion Desk`
- `Drawer`
- `Bottom Mode Bar`
- `Tool Rail`

Required operating modes:

- `profile mode`
- `project mode`
- `working mode`
- `presentation mode`

## Core User Flow

1. Enter `/workspace`.
2. Load or create studio context.
3. Add project input, references, and keywords.
4. Interpret the brief.
5. Cluster references.
6. Generate 2–3 direction options.
7. Compare and discuss options.
8. Select one direction.
9. Refine the selected direction into review/presentation-ready output.

## Required Boards

- `Studio Profile Board`
- `Brief Board`
- `Reference Board`
- `Direction Board`

Each direction option should include:

- concept title
- concept statement
- key words
- grouped reference logic
- AI summary
- pros
- trade-offs
- recommended use

## Scope For The First Demo

Must have:

- one `/workspace` route
- left-side board-first workspace
- right-side Discussion Desk
- 2–3 clearly differentiated options
- board-grounded reasoning
- review-ready and presentation-ready board states

Can be lightweight or stubbed:

- profile save/load details
- deep editing
- advanced discussion tooling
- polished persistence versioning

Explicitly deferred:

- full rendering suite
- massing/render pipelines
- export automation
- complex collaboration and permissions
- enterprise admin
- route-heavy product expansion

## Source Of Truth Order

1. `frontend/code.html` for layout, shell composition, and spatial hierarchy
2. `frontend/DESIGN.md` for design language and surface rules
3. product docs under `doc/` for flows, entities, and constraints
4. any future code implementation must conform to the above, not reinterpret them

## Implementation Acceptance

The build is aligned only if:

- the product still reads as an `AI Pin-up Board System`
- the shell stays single-workspace, not multi-page
- the board remains primary and forms remain secondary
- the Discussion Desk stays contextual, not generic chat
- the product is obviously about direction clarity, not rendering flash
