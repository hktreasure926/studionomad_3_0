"use client";

import { useCallback, useMemo, useState } from "react";

import type {
  DiscussionAttachment,
  DiscussionMessage,
  DiscussionState,
  DiscussionTopic,
  DiscussionRole
} from "../types";

const defaultDiscussionState: DiscussionState = {
  messages: [],
  activeTopic: null,
  activeBoardId: null,
  quickActions: ["Interpret brief", "Cluster references", "Compare options", "Prepare presentation"],
  attachments: []
};

function buildDiscussionState(partial?: Partial<DiscussionState>): DiscussionState {
  return {
    ...defaultDiscussionState,
    ...partial,
    messages: partial?.messages ?? [],
    activeTopic: partial?.activeTopic ?? null,
    activeBoardId: partial?.activeBoardId ?? null,
    quickActions: partial?.quickActions ?? defaultDiscussionState.quickActions,
    attachments: partial?.attachments ?? []
  };
}

function createMessage(
  role: DiscussionRole,
  text: string,
  topicId: string | null,
  boardId: DiscussionState["activeBoardId"]
): DiscussionMessage {
  return {
    id: globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    role,
    text,
    topicId,
    boardId,
    createdAt: new Date().toISOString()
  };
}

export function useDiscussionState(initialState?: Partial<DiscussionState>) {
  const [state, setState] = useState<DiscussionState>(() => buildDiscussionState(initialState));

  const addMessage = useCallback((
    role: DiscussionRole,
    text: string,
    options?: {
      topicId?: string | null;
      boardId?: DiscussionState["activeBoardId"];
    }
  ) => {
    setState((current) => {
      const message = createMessage(
        role,
        text,
        options?.topicId ?? current.activeTopic?.id ?? null,
        options?.boardId ?? current.activeBoardId
      );

      return {
        ...current,
        messages: [...current.messages, message]
      };
    });
  }, []);

  const setActiveTopic = useCallback((activeTopic: DiscussionTopic | null) => {
    setState((current) => ({
      ...current,
      activeTopic,
      activeBoardId: activeTopic?.boardId ?? current.activeBoardId
    }));
  }, []);

  const setActiveBoardId = useCallback((activeBoardId: DiscussionState["activeBoardId"]) => {
    setState((current) => {
      const activeTopic = current.activeTopic && current.activeTopic.boardId === activeBoardId ? current.activeTopic : null;

      return {
        ...current,
        activeBoardId,
        activeTopic
      };
    });
  }, []);

  const addAttachment = useCallback((attachment: DiscussionAttachment) => {
    setState((current) => ({
      ...current,
      attachments: [...current.attachments, attachment]
    }));
  }, []);

  const setQuickActions = useCallback((quickActions: string[]) => {
    setState((current) => ({
      ...current,
      quickActions
    }));
  }, []);

  const resetDiscussionState = useCallback(() => {
    setState(defaultDiscussionState);
  }, []);

  const linkedMessageCount = useMemo(
    () => state.messages.filter((message) => Boolean(message.boardId || message.topicId)).length,
    [state.messages]
  );

  const actions = useMemo(
    () => ({
      addMessage,
      setActiveTopic,
      setActiveBoardId,
      addAttachment,
      setQuickActions,
      resetDiscussionState
    }),
    [addAttachment, addMessage, resetDiscussionState, setActiveBoardId, setActiveTopic, setQuickActions]
  );

  return [state, linkedMessageCount, actions] as const;
}
