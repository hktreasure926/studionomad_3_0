# StudioNomad 3.0 State and Service Contracts

## Architecture Objective

Prevent the rebuild from collapsing back into one giant shell component.

UI composition, state, persistence, and AI workflow logic must be separated.

## State Domains

### `workspace-ui-state`

Owns:

- active mode
- working vs presentation view
- active board
- board focus state
- drawer open state
- tool rail selection

### `profile-state`

Owns:

- seed profile
- draft profile
- saved profile
- profile version metadata
- profile readiness status

### `project-state`

Owns:

- project brief inputs
- uploaded references
- grouped reference clusters
- generated direction options
- selected direction
- presentation output

### `discussion-state`

Owns:

- message history
- active topic
- board-linked discussion context
- quick actions
- attachments

### `job-state`

Owns:

- in-flight action
- loading flags
- recoverable errors
- fallback mode
- retry state

## Project Lifecycle States

- `empty`
- `profile-loading`
- `project-drafting`
- `brief-interpreted`
- `references-clustered`
- `directions-ready`
- `direction-selected`
- `presentation-ready`
- `fallback-active`

The UI should never imply a later state before its prerequisites exist.

## Invalid States To Guard Against

- selected direction without generated directions
- direction comparison without clustered references
- presentation mode without a selected direction
- stale active board after context reset
- drawer profile selection not reflected in project context
- message thread detached from active board/topic

## Service Modules

### `profile-service`

Responsibilities:

- load seed profile
- create draft profile
- save profile
- load saved profile
- compare versions

### `brief-service`

Responsibilities:

- normalize project input
- interpret brief
- extract priorities and tensions
- produce board-ready brief summary

### `reference-service`

Responsibilities:

- ingest references
- cluster references
- label cluster logic
- link clusters to options

### `direction-service`

Responsibilities:

- generate 2–3 differentiated directions
- compare directions
- select direction
- refine selected direction

### `discussion-service`

Responsibilities:

- send and store messages
- map messages to active board/topic
- keep discussion contextual
- trigger next-step suggestions

### `presentation-service`

Responsibilities:

- convert selected direction into internal review mode
- convert selected direction into client-ready mode
- collapse or elevate board detail based on mode

### `storage-service`

Responsibilities:

- safe parse
- safe defaults
- versioned persistence
- migration hooks
- corruption fallback

## Persistence Defaults

For the first implementation pass:

- local storage is acceptable
- all storage access should go through `storage-service`
- storage reads must tolerate missing, stale, or malformed data
- failures must degrade gracefully into usable fallback UI

## Dispatcher Rule

Use one workflow action dispatcher or equivalent command layer for:

- profile actions
- project actions
- generation actions
- discussion actions

This prevents duplicate triggers and scattered in-flight guards.

## Acceptance Criteria

- `WorkspaceShell` orchestrates but does not own business logic
- every state slice has a clear owner
- services are domain-scoped and testable
- invalid states are explicitly prevented
- persistence failures do not break the workspace
