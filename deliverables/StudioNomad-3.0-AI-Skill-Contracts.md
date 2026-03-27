# StudioNomad 3.0 AI Skill Contracts

## Contracting Rule

Product skills are implementation-facing service contracts, not vague prompt names.

Each skill needs:

- purpose
- inputs
- outputs
- workflow trigger
- dependencies
- MVP status

## Core Skills

### `brief_interpreter`

Purpose:
Turn messy brief input into a workable project framing.

Inputs:

- project metadata
- notes
- keywords
- client comments

Outputs:

- brief summary
- must-keep list
- must-explore list
- tensions and ambiguities

Trigger:
After project input is created or updated.

Dependencies:
None.

Status:
`MVP core`

### `reference_clusterer`

Purpose:
Organize references into meaningful clusters instead of one flat pool.

Inputs:

- uploaded images
- links
- captions
- notes

Outputs:

- reference groups
- labels
- contradictions
- overlap notes

Trigger:
After enough references exist.

Dependencies:
Project context from `brief_interpreter`.

Status:
`MVP core`

### `studio_profile_summarizer`

Purpose:
Turn studio preferences into reusable background context.

Inputs:

- studio name
- style cues
- avoid list
- mood/material preferences
- presentation tone

Outputs:

- profile summary
- style modes
- avoid patterns
- presentation preferences

Trigger:
When creating or loading profile context.

Dependencies:
None.

Status:
`MVP core`

### `direction_framer`

Purpose:
Generate 2–3 genuinely differentiated concept directions.

Inputs:

- interpreted brief
- reference clusters
- studio profile

Outputs:

- Option A
- Option B
- Option C
- recommendation notes
- pros and trade-offs

Trigger:
After brief and reference context are ready.

Dependencies:
`brief_interpreter`, `reference_clusterer`, `studio_profile_summarizer`

Status:
`MVP core`

### `board_curator`

Purpose:
Translate raw outputs into readable board structure.

Inputs:

- brief output
- clusters
- directions
- current mode

Outputs:

- board grouping
- pin priority
- collapse decisions
- review/presentation arrangement

Trigger:
Whenever board content changes materially.

Dependencies:
All core content skills.

Status:
`MVP core`

### `context_linker`

Purpose:
Keep board, discussion, and option context aligned.

Inputs:

- active board
- active topic
- selected direction
- recent messages

Outputs:

- resolved current context
- linked references
- linked option reasoning

Trigger:
Whenever discussion or board focus changes.

Dependencies:
Discussion and workspace state.

Status:
`MVP core`

## Secondary Skills

- `presentation_packer`: shape final review/client output
- `board_compare_helper`: compare options clearly
- `annotation_helper`: create notes and callouts on board artifacts
- `discussion_memory`: preserve useful conversation context
- `profile_compare`: compare seed/current/saved profile versions

Status for all:
`Phase 2`

## Deferred Plug-In Skills

- `massing_to_render`
- `angle_shift`
- `weather_shift`
- `style_transfer`
- `vision_analysis`

Status for all:
`Deferred`

These may exist later as optional tools, but they must not drive the product narrative or block the demo.

## MVP Workflow Mapping

1. `studio_profile_summarizer`
2. `brief_interpreter`
3. `reference_clusterer`
4. `direction_framer`
5. `board_curator`
6. `context_linker`

That sequence is the minimum skill chain required to prove the product.
