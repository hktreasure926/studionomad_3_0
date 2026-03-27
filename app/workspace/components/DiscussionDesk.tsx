"use client";

import { useRef, type KeyboardEvent } from "react";

import type { DiscussionAttachment, DiscussionMessage, WorkspaceBoardKey } from "../../../lib/types";

type DiscussionDeskProps = {
  activeTopic: string;
  quickActions: string[];
  followUpActions: string[];
  discussion: DiscussionMessage[];
  attachments: DiscussionAttachment[];
  linkedMessageCount: number;
  presentationSummary: string;
  activeBoard: WorkspaceBoardKey;
  draftMessage: string;
  isToolRunning: boolean;
  toolStatusLabel: string;
  onQuickAction: (action: string) => void;
  onDraftMessageChange: (value: string) => void;
  onSendMessage: () => void;
  onUploadAttachment: (fileName?: string) => void;
  onSelectAttachmentBoard: (board: WorkspaceBoardKey) => void;
};

function formatRole(role: DiscussionMessage["role"]) {
  if (role === "user") return "Studio";
  if (role === "note") return "Linked Note";
  return "AI Partner";
}

export default function DiscussionDesk({
  activeTopic,
  quickActions,
  followUpActions,
  discussion,
  attachments,
  linkedMessageCount,
  presentationSummary,
  activeBoard,
  draftMessage,
  isToolRunning,
  toolStatusLabel,
  onQuickAction,
  onDraftMessageChange,
  onSendMessage,
  onUploadAttachment,
  onSelectAttachmentBoard
}: DiscussionDeskProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const latestAttachment = attachments[attachments.length - 1] ?? null;

  const handleComposerKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
      event.preventDefault();
      onSendMessage();
    }
  };

  return (
    <aside className="deskColumn">
      <div className="deskShell">
        <div className="deskHeader">
          <div>
            <p className="eyebrow">Discussion Desk</p>
            <h2>Consultation</h2>
            <p className="deskSubcopy">
              Topic: {activeTopic} · Active board: {activeBoard} · Linked notes: {linkedMessageCount}
            </p>
            <p className="deskSubcopy">{toolStatusLabel}</p>
          </div>
          <button type="button" className="ghostButton">
            ...
          </button>
        </div>

        <div className="actionRow">
          {quickActions.map((action) => (
            <button
              key={action}
              className="actionChip"
              type="button"
              onClick={() => onQuickAction(action)}
            >
              {action}
            </button>
          ))}
        </div>

        <div className="messageStack">
          {discussion.map((item) => (
            <article key={item.id} className={`messageBubble ${item.role}`}>
              <p className="messageRole">{formatRole(item.role)}</p>
              <p>{item.text}</p>
            </article>
          ))}
        </div>

        {latestAttachment ? (
          <div className="attachmentCard">
            <div className="attachmentIcon">{latestAttachment.type.slice(0, 3)}</div>
            <div className="attachmentCopy">
              <strong>{latestAttachment.name}</strong>
              <p>{latestAttachment.note ?? "Attached to the current discussion thread."}</p>
              <div className="attachmentBoardRow">
                {latestAttachment.linkedBoardIds.map((boardId) => (
                  <button
                    key={`${latestAttachment.id}-${boardId}`}
                    type="button"
                    className="attachmentBoardChip"
                    onClick={() => onSelectAttachmentBoard(boardId)}
                  >
                    {boardId}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : null}

        <p className="presentationNote">{presentationSummary}</p>
        <div className="followUpRow">
          {followUpActions.map((action) => (
            <button
              key={action}
              type="button"
              className="followUpChip"
              onClick={() => onDraftMessageChange(action)}
            >
              {action}
            </button>
          ))}
        </div>

        <div className="inputShell">
          <textarea
            aria-label="Message StudioNomad"
            value={draftMessage}
            placeholder="Ask the desk to compare, refine, or prepare..."
            onChange={(event) => onDraftMessageChange(event.target.value)}
            onKeyDown={handleComposerKeyDown}
          />
          <button type="button" onClick={onSendMessage} disabled={isToolRunning}>
            Send
          </button>
        </div>
        <div className="deskFooterActions">
          <input
            ref={fileInputRef}
            type="file"
            className="deskFileInput"
            onChange={(event) => onUploadAttachment(event.target.files?.[0]?.name)}
          />
          <button
            type="button"
            className="actionChip"
            onClick={() => fileInputRef.current?.click()}
          >
            Upload attachment
          </button>
          <button type="button" className="actionChip" onClick={() => onUploadAttachment()}>
            Add quick note file
          </button>
        </div>
      </div>
    </aside>
  );
}
