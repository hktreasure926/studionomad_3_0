"use client";

import { useCallback, useMemo, useState } from "react";

import type {
  BoardLayout,
  BoardViewport,
  ToolRailSelection,
  WorkspaceBoardKey,
  WorkspaceMode,
  WorkspaceUiState,
  WorkspaceViewMode
} from "../types";

const defaultViewport: BoardViewport = {
  zoom: 1,
  panX: 0,
  panY: 0
};

const defaultWorkspaceUiState: WorkspaceUiState = {
  activeMode: "working",
  viewMode: "working",
  activeBoard: "brief",
  focusedBoardId: null,
  drawerOpen: true,
  toolRailSelection: "layout",
  viewport: defaultViewport,
  boardLayout: {},
  showAddBoardMenu: false
};

const boardByMode: Record<WorkspaceMode, WorkspaceBoardKey> = {
  working: "brief",
  presentation: "directions"
};

const viewByMode: Record<WorkspaceMode, WorkspaceViewMode> = {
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
    activeBoard: initialState?.activeBoard ?? boardByMode[activeMode],
    viewport: initialState?.viewport ?? defaultViewport,
    boardLayout: initialState?.boardLayout ?? {},
    showAddBoardMenu: initialState?.showAddBoardMenu ?? false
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

  const setViewport = useCallback((viewport: BoardViewport) => {
    setState((current) => ({
      ...current,
      viewport
    }));
  }, []);

  const setBoardLayout = useCallback((boardId: string, layout: BoardLayout) => {
    setState((current) => ({
      ...current,
      boardLayout: {
        ...current.boardLayout,
        [boardId]: layout
      }
    }));
  }, []);

  const setShowAddBoardMenu = useCallback((showAddBoardMenu: boolean) => {
    setState((current) => ({
      ...current,
      showAddBoardMenu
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
      setViewport,
      setBoardLayout,
      setShowAddBoardMenu,
      resetWorkspaceUi
    }),
    [
      resetWorkspaceUi,
      setActiveBoard,
      setActiveMode,
      setBoardLayout,
      setDrawerOpen,
      setFocusedBoardId,
      setShowAddBoardMenu,
      setToolRailSelection,
      setViewport
    ]
  );

  return [state, actions] as const;
}
