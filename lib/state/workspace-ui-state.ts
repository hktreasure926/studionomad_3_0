"use client";

import { useCallback, useMemo, useState } from "react";

import type {
  ToolRailSelection,
  WorkspaceBoardKey,
  WorkspaceMode,
  WorkspaceUiState,
  WorkspaceViewMode
} from "../types";

const defaultWorkspaceUiState: WorkspaceUiState = {
  activeMode: "working",
  viewMode: "working",
  activeBoard: "directions",
  focusedBoardId: null,
  drawerOpen: true,
  toolRailSelection: "layout"
};

const boardByMode: Record<WorkspaceMode, WorkspaceBoardKey> = {
  profile: "profile",
  project: "brief",
  working: "directions",
  presentation: "directions"
};

const viewByMode: Record<WorkspaceMode, WorkspaceViewMode> = {
  profile: "working",
  project: "working",
  working: "working",
  presentation: "presentation"
};

function buildWorkspaceUiState(initialState?: Partial<WorkspaceUiState>): WorkspaceUiState {
  const activeMode = initialState?.activeMode ?? defaultWorkspaceUiState.activeMode;

  return {
    ...defaultWorkspaceUiState,
    ...initialState,
    activeMode,
    viewMode: viewByMode[activeMode],
    activeBoard: boardByMode[activeMode]
  };
}

export function useWorkspaceUiState(initialState?: Partial<WorkspaceUiState>) {
  const [state, setState] = useState<WorkspaceUiState>(() => buildWorkspaceUiState(initialState));

  const setActiveMode = useCallback((activeMode: WorkspaceMode) => {
    setState((current) => ({
      ...current,
      activeMode,
      viewMode: viewByMode[activeMode],
      activeBoard: boardByMode[activeMode]
    }));
  }, []);

  const setActiveBoard = useCallback((activeBoard: WorkspaceBoardKey) => {
    setState((current) => ({
      ...current,
      activeBoard
    }));
  }, []);

  const setFocusedBoardId = useCallback((focusedBoardId: string | null) => {
    setState((current) => ({
      ...current,
      focusedBoardId
    }));
  }, []);

  const setDrawerOpen = useCallback((drawerOpen: boolean) => {
    setState((current) => ({
      ...current,
      drawerOpen
    }));
  }, []);

  const setToolRailSelection = useCallback((toolRailSelection: ToolRailSelection) => {
    setState((current) => ({
      ...current,
      toolRailSelection
    }));
  }, []);

  const resetWorkspaceUi = useCallback(() => {
    setState(defaultWorkspaceUiState);
  }, []);

  const actions = useMemo(
    () => ({
      setActiveMode,
      setActiveBoard,
      setFocusedBoardId,
      setDrawerOpen,
      setToolRailSelection,
      resetWorkspaceUi
    }),
    [resetWorkspaceUi, setActiveBoard, setActiveMode, setDrawerOpen, setFocusedBoardId, setToolRailSelection]
  );

  return [state, actions] as const;
}
