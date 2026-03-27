import type { DirectionCard, StudioProfile, WorkspaceBoardKey } from "../../../lib/types";

type BoardFocusViewProps = {
  focusedBoardId: string | null;
  activeBoard: WorkspaceBoardKey;
  selectedDirection: DirectionCard | null;
  profile: StudioProfile;
  briefSummary: string;
  referenceCount: number;
  presentationSummary: string;
  onClose: () => void;
};

export default function BoardFocusView({
  focusedBoardId,
  activeBoard,
  selectedDirection,
  profile,
  briefSummary,
  referenceCount,
  presentationSummary,
  onClose
}: BoardFocusViewProps) {
  if (!focusedBoardId) {
    return null;
  }

  return (
    <div className="boardFocusOverlay" role="dialog" aria-modal="true">
      <div className="boardFocusPanel">
        <div className="drawerHeader">
          <div>
            <p className="eyebrow">Board Focus</p>
            <h3>{focusedBoardId} board</h3>
          </div>
          <button type="button" className="ghostButton" onClick={onClose}>
            Close
          </button>
        </div>
        <p className="focusLead">
          Focus mode lets you review one board without losing the workspace context.
        </p>
        {focusedBoardId === "brief" ? (
          <div className="focusCard">
            <strong>Brief alignment</strong>
            <p>{briefSummary}</p>
          </div>
        ) : null}
        {focusedBoardId === "profile" ? (
          <div className="focusCard">
            <strong>{profile.name}</strong>
            <p>{profile.summary}</p>
          </div>
        ) : null}
        {focusedBoardId === "references" ? (
          <div className="focusCard">
            <strong>Reference board</strong>
            <p>{referenceCount} live references are currently shaping the direction comparisons.</p>
          </div>
        ) : null}
        {focusedBoardId === "directions" ? (
          <div className="focusCard">
            <strong>{selectedDirection?.title ?? "No direction selected yet"}</strong>
            <p>{selectedDirection?.statement ?? presentationSummary}</p>
          </div>
        ) : null}
        {focusedBoardId !== "brief" &&
        focusedBoardId !== "profile" &&
        focusedBoardId !== "references" &&
        focusedBoardId !== "directions" ? (
          <div className="focusCard">
            <strong>{focusedBoardId ?? activeBoard}</strong>
            <p>The current board is active and ready for closer review.</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
