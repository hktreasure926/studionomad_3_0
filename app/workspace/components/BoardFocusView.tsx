import type { BoardInstance, CustomBoard, DirectionCard, ProjectAnalysis, WorkspaceBoardKey } from "../../../lib/types";

type BoardFocusViewProps = {
  focusedBoard: BoardInstance | null;
  activeBoard: WorkspaceBoardKey;
  selectedDirection: DirectionCard | null;
  analysis: ProjectAnalysis;
  briefSummary: string;
  referenceCount: number;
  customBoards: CustomBoard[];
  presentationSummary: string;
  onClose: () => void;
};

export default function BoardFocusView({
  focusedBoard,
  activeBoard,
  selectedDirection,
  analysis,
  briefSummary,
  referenceCount,
  customBoards,
  presentationSummary,
  onClose
}: BoardFocusViewProps) {
  if (!focusedBoard) {
    return null;
  }

  const customBoard = customBoards.find((board) => board.id === focusedBoard.id) ?? null;

  return (
    <div className="boardFocusOverlay" role="dialog" aria-modal="true">
      <div className="boardFocusPanel">
        <div className="drawerHeader">
          <div>
            <p className="eyebrow">Board Focus</p>
            <h3>{focusedBoard.title}</h3>
          </div>
          <button type="button" className="ghostButton" onClick={onClose}>
            Close
          </button>
        </div>
        <p className="focusLead">
          Focus mode lets you review one board without losing the workspace context.
        </p>
        {focusedBoard.kind === "brief" ? (
          <div className="focusCard">
            <strong>Brief alignment</strong>
            <p>{briefSummary}</p>
          </div>
        ) : null}
        {focusedBoard.kind === "analysis" ? (
          <div className="focusCard">
            <strong>Analysis summary</strong>
            <p>{analysis.summary}</p>
          </div>
        ) : null}
        {focusedBoard.kind === "references" ? (
          <div className="focusCard">
            <strong>Reference board</strong>
            <p>{referenceCount} live references are currently shaping the direction comparisons.</p>
          </div>
        ) : null}
        {focusedBoard.kind === "directions" ? (
          <div className="focusCard">
            <strong>{selectedDirection?.title ?? "No direction selected yet"}</strong>
            <p>{selectedDirection?.statement ?? presentationSummary}</p>
          </div>
        ) : null}
        {customBoard ? (
          <div className="focusCard">
            <strong>{customBoard.title}</strong>
            <p>{customBoard.summary}</p>
          </div>
        ) : null}
        {!customBoard &&
        focusedBoard.kind !== "brief" &&
        focusedBoard.kind !== "analysis" &&
        focusedBoard.kind !== "references" &&
        focusedBoard.kind !== "directions" ? (
          <div className="focusCard">
            <strong>{focusedBoard.title ?? activeBoard}</strong>
            <p>The current board is active and ready for closer review.</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
