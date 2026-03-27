# StudioNomad 3.0 Wave 1 Deliverables

This folder implements the PM wave-1 plan for StudioNomad 3.0.

It freezes the product and architecture into an execution-ready pack before any code rebuild starts.

## Files

- `StudioNomad-3.0-Canonical-Build-Brief.md`
- `StudioNomad-3.0-Workspace-IA-and-Shell-Spec.md`
- `StudioNomad-3.0-State-and-Service-Contracts.md`
- `StudioNomad-3.0-AI-Skill-Contracts.md`
- `StudioNomad-3.0-Guardrail-Checklist.md`

## Wave 1 Agent Lanes

- `spec_synthesizer`: canonical brief and product freeze
- `frontend_shell_architect`: workspace IA, shell, layout, and anti-drift UI rules
- `workflow_state_architect`: state model, service boundaries, and failure handling
- `agent_skill_designer`: AI skill contracts, dependencies, and MVP/deferred split

## Build Order After Wave 1

1. Build a static but usable `/workspace` shell from the shell spec.
2. Implement the board system for Brief, Studio Profile, Reference, and Direction.
3. Add clean service modules for profile, brief, references, directions, discussion, and presentation.
4. Connect the end-to-end messy-input-to-directions flow.
5. Add presentation mode.
6. Keep render and visual plug-ins deferred until the core demo is stable.
