"use client";

import { useCallback, useMemo, useState } from "react";

import type { ToolJobState } from "../types";

const defaultToolJobState: ToolJobState = {
  activeJobId: null,
  activeTool: null,
  status: "idle",
  error: null,
  fallbackMessage: null
};

export function useToolJobState(initialState?: Partial<ToolJobState>) {
  const [state, setState] = useState<ToolJobState>({
    ...defaultToolJobState,
    ...initialState
  });

  const startJob = useCallback((activeTool: string) => {
    setState({
      activeJobId: `${activeTool}-${Date.now()}`,
      activeTool,
      status: "running",
      error: null,
      fallbackMessage: null
    });
  }, []);

  const completeJob = useCallback((fallbackMessage?: string) => {
    setState((current) => ({
      ...current,
      status: "success",
      fallbackMessage: fallbackMessage ?? current.fallbackMessage
    }));
  }, []);

  const failJob = useCallback((error: string, fallbackMessage?: string) => {
    setState((current) => ({
      ...current,
      status: "error",
      error,
      fallbackMessage: fallbackMessage ?? current.fallbackMessage
    }));
  }, []);

  const resetJob = useCallback(() => {
    setState(defaultToolJobState);
  }, []);

  const actions = useMemo(
    () => ({
      startJob,
      completeJob,
      failJob,
      resetJob
    }),
    [completeJob, failJob, resetJob, startJob]
  );

  return [state, actions] as const;
}
