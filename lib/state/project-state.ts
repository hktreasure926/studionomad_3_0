"use client";

import { useCallback, useMemo, useState } from "react";

import type {
  CustomBoard,
  DirectionCard,
  DirectionComparison,
  ProjectAnalysis,
  ProjectBriefInput,
  ProjectLifecycleState,
  ProjectPresentationMode,
  ProjectState,
  ReferenceAsset,
  ReferenceCluster
} from "../types";

const defaultProjectState: ProjectState = {
  lifecycle: "empty",
  brief: null,
  analysis: null,
  references: [],
  referenceClusters: [],
  directions: [],
  comparison: null,
  selectedDirectionId: null,
  presentationMode: "internal-review",
  customBoards: []
};

function nextLifecycleFromProjectState(state: ProjectState): ProjectLifecycleState {
  if (state.directions.length > 0 && state.selectedDirectionId) {
    return state.presentationMode === "client-ready" ? "presentation-ready" : "direction-selected";
  }

  if (state.directions.length > 0) {
    return "directions-ready";
  }

  if (state.referenceClusters.length > 0) {
    return "references-clustered";
  }

  if (state.analysis) {
    return "brief-interpreted";
  }

  if (state.brief) {
    return "brief-interpreted";
  }

  return "empty";
}

function buildProjectState(partial?: Partial<ProjectState>): ProjectState {
  const directions = partial?.directions ?? [];
  const selectedDirectionId = partial?.selectedDirectionId ?? null;
  const sanitizedSelectedDirectionId =
    selectedDirectionId && directions.some((direction) => direction.id === selectedDirectionId)
      ? selectedDirectionId
      : null;

  const nextState: ProjectState = {
    ...defaultProjectState,
    ...partial,
    brief: partial?.brief ?? null,
    analysis: partial?.analysis ?? null,
    references: partial?.references ?? [],
    referenceClusters: partial?.referenceClusters ?? [],
    directions,
    comparison: partial?.comparison ?? null,
    selectedDirectionId: sanitizedSelectedDirectionId,
    presentationMode: partial?.presentationMode ?? "internal-review",
    lifecycle: partial?.lifecycle ?? defaultProjectState.lifecycle,
    customBoards: partial?.customBoards ?? []
  };

  return {
    ...nextState,
    lifecycle: nextLifecycleFromProjectState(nextState)
  };
}

export function useProjectState(initialState?: Partial<ProjectState>) {
  const [state, setState] = useState<ProjectState>(() => buildProjectState(initialState));

  const setBrief = useCallback((brief: ProjectBriefInput | null) => {
    setState((current) =>
      buildProjectState({
        ...current,
        brief
      })
    );
  }, []);

  const setReferences = useCallback((references: ReferenceAsset[]) => {
    setState((current) =>
      buildProjectState({
        ...current,
        references
      })
    );
  }, []);

  const setAnalysis = useCallback((analysis: ProjectAnalysis | null) => {
    setState((current) =>
      buildProjectState({
        ...current,
        analysis
      })
    );
  }, []);

  const setReferenceClusters = useCallback((referenceClusters: ReferenceCluster[]) => {
    setState((current) =>
      buildProjectState({
        ...current,
        referenceClusters
      })
    );
  }, []);

  const setDirections = useCallback((directions: DirectionCard[]) => {
    setState((current) =>
      buildProjectState({
        ...current,
        directions
      })
    );
  }, []);

  const setComparison = useCallback((comparison: DirectionComparison | null) => {
    setState((current) =>
      buildProjectState({
        ...current,
        comparison
      })
    );
  }, []);

  const setSelectedDirectionId = useCallback((selectedDirectionId: string | null) => {
    setState((current) => {
      return buildProjectState({
        ...current,
        selectedDirectionId:
          selectedDirectionId && current.directions.some((direction) => direction.id === selectedDirectionId)
            ? selectedDirectionId
            : null
      });
    });
  }, []);

  const setPresentationMode = useCallback((presentationMode: ProjectPresentationMode) => {
    setState((current) =>
      buildProjectState({
        ...current,
        presentationMode
      })
    );
  }, []);

  const addCustomBoard = useCallback((customBoard: CustomBoard) => {
    setState((current) =>
      buildProjectState({
        ...current,
        customBoards: [...current.customBoards, customBoard]
      })
    );
  }, []);

  const resetProjectState = useCallback(() => {
    setState(defaultProjectState);
  }, []);

  const selectedDirection = useMemo(
    () => state.directions.find((direction) => direction.id === state.selectedDirectionId) ?? null,
    [state.directions, state.selectedDirectionId]
  );

  const actions = useMemo(
    () => ({
      setBrief,
      setAnalysis,
      setReferences,
      setReferenceClusters,
      setDirections,
      setComparison,
      setSelectedDirectionId,
      setPresentationMode,
      addCustomBoard,
      resetProjectState
    }),
    [
      addCustomBoard,
      resetProjectState,
      setAnalysis,
      setBrief,
      setComparison,
      setDirections,
      setPresentationMode,
      setReferenceClusters,
      setReferences,
      setSelectedDirectionId
    ]
  );

  return [state, selectedDirection, actions] as const;
}
