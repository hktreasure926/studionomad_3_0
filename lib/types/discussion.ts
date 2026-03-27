import type { WorkspaceBoardKey } from "./workspace";

export type DiscussionRole = "assistant" | "user" | "note";

export type DiscussionAttachment = {
  id: string;
  name: string;
  type: string;
  linkedBoardIds: WorkspaceBoardKey[];
  note?: string;
};

export type DiscussionTopic = {
  id: string;
  title: string;
  boardId: WorkspaceBoardKey;
};

export type DiscussionMessage = {
  id: string;
  role: DiscussionRole;
  text: string;
  topicId: string | null;
  boardId: WorkspaceBoardKey | null;
  createdAt: string;
};

export type DiscussionState = {
  messages: DiscussionMessage[];
  activeTopic: DiscussionTopic | null;
  activeBoardId: WorkspaceBoardKey | null;
  quickActions: string[];
  attachments: DiscussionAttachment[];
};
