# StudioNomad 3.0 Workspace IA and Shell Spec

## Shell Model

StudioNomad 3.0 should be rebuilt around one route:

- `/workspace`

The shell is a single continuous environment, not a cluster of unrelated pages.

## Main Composition

Desktop layout:

- top floating editorial navigation
- left floating `Tool Rail`
- center-left `Pin-up Board` field as the primary workspace
- right fixed `Discussion Desk`
- bottom floating `Mode Bar`
- optional `Drawer` that overlays without breaking the board/desk relationship

Mobile/tablet fallback:

- preserve one-workspace mental model
- board remains primary
- Discussion Desk becomes a slide-over or stacked panel
- Tool Rail and Mode Bar collapse into compact controls
- avoid introducing a dashboard landing page

## Component Map

- `WorkspaceShell`
- `TopNav`
- `ToolRail`
- `PinupBoard`
- `DiscussionDesk`
- `Drawer`
- `BottomModeBar`
- `BoardFocusView`
- `BriefBoard`
- `StudioProfileBoard`
- `ReferenceBoard`
- `DirectionBoard`
- `WorkingView`
- `PresentationView`

## Information Architecture

### Board Side

The board side holds pinned working artifacts:

- project title and workspace framing
- brief summary
- studio context
- clustered references
- live direction cards
- selected direction refinement state

### Discussion Desk

The desk side handles:

- user prompts and uploads
- AI clarifications
- option comparisons
- next-step actions
- attachments and board-linked reasoning

### Drawer

The drawer handles:

- saved studio profiles
- profile versions
- recent board contexts
- reusable context layers

## Visual System Rules

Derived from `frontend/DESIGN.md` and `frontend/code.html`.

- Use warm paper/stone/graphite colors.
- Use `Newsreader` for editorial display and `Manrope` for functional UI.
- Use tonal shifts instead of hard divider lines.
- Keep rounded geometry soft and generous.
- Prefer layered surfaces and whitespace over rigid boxy layouts.
- Use subtle ambient shadows only when lift is necessary.
- Keep the board field breathable and asymmetrical.

## Prototype Anchors To Preserve

- a drafting-grid style board background
- large editorial project title
- layered floating boards with uneven positioning
- compact floating tool rail
- glassy right-side discussion panel
- calm, non-enterprise navigation

## Anti-Drift Rules

Do not:

- convert the shell into a dashboard
- move core interaction into a form page
- treat the desk as a generic AI chat column
- replace layered boards with flat cards in a strict grid
- introduce dense enterprise chrome
- split profile/project into separate primary routes

## Minimum Static Shell Milestone

The first implementation milestone should render:

- top nav
- tool rail
- board field with title and four board zones
- right Discussion Desk
- bottom mode bar

The milestone is successful if the page already reads as a design workspace before any real AI behavior is attached.
