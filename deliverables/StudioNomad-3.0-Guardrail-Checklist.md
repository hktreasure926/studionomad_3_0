# StudioNomad 3.0 Guardrail Checklist

## Product Guardrails

- Keep one identity only: `AI Pin-up Board System`.
- The product helps with direction clarity, not flashy rendering.
- The board is the primary artifact.
- The Discussion Desk exists to support the board, not replace it.

## UX Guardrails

- Keep one shared `/workspace`.
- Board-first, forms-second.
- Use editorial hierarchy, tonal layering, and generous whitespace.
- Avoid dashboard widgets, dense chrome, and generic chatbot UI.
- Preserve the left board / right desk mental model.

## Architecture Guardrails

- Do not re-create a giant shell component.
- Split state by workspace UI, profile, project, discussion, and jobs.
- Keep business logic in services, not view components.
- Route all persistence through a storage service.
- Use a single action dispatcher or equivalent workflow command layer.

## Failure Prevention Checklist

- Guard against local-storage parse failures.
- Guard against missing defaults.
- Guard against duplicate action triggers.
- Guard against stale board selection.
- Guard against stale selected direction.
- Guard against presentation mode without a chosen direction.
- Guard against AI failures by supporting fallback mode.

## Prioritization Guardrails

- Freeze product essence before implementation sprawl.
- Build shell before plug-ins.
- Build board system before render tooling.
- Prove messy-input-to-directions before visual extras.
- Keep plug-in tools deferred unless the core demo is already convincing.

## Review Checklist Before Coding

- Does this change strengthen the board-first workspace?
- Does this change keep the desk contextual rather than generic?
- Does this change preserve one product identity?
- Does this change reduce, rather than increase, shell complexity?
- Does this change move the demo closer to 2–3 clear directions?
