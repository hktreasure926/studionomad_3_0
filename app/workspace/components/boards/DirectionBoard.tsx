import type { CSSProperties } from "react";

import type { DirectionCard } from "../../../../lib/types";

type DirectionBoardProps = {
  directions: DirectionCard[];
  selectedDirectionId: string | null;
  presentationSummary: string;
  isPresentationMode: boolean;
  isActive: boolean;
  onActivate: () => void;
  onSelectDirection: (directionId: string) => void;
  onFocus: () => void;
  style?: CSSProperties;
};

export default function DirectionBoard({
  directions,
  selectedDirectionId,
  presentationSummary,
  isPresentationMode,
  isActive,
  onActivate,
  onSelectDirection,
  onFocus,
  style
}: DirectionBoardProps) {
  return (
    <article
      className={`boardCard directionBoard ${isActive ? "boardCardActive" : ""}`}
      onClick={onActivate}
      style={style}
    >
      <div className="boardMeta">Direction Board</div>
      <button type="button" className="boardFocusButton" onClick={(event) => {
        event.stopPropagation();
        onFocus();
      }}>
        Focus
      </button>
      {isPresentationMode ? <p className="presentationSummary">{presentationSummary}</p> : null}
      <div className="directionList">
        {directions.map((direction) => (
          <section
            key={direction.id}
            className={`directionCard ${direction.featured ? "featured" : ""} ${
              selectedDirectionId === direction.id ? "selected" : ""
            } ${isPresentationMode && selectedDirectionId !== direction.id ? "muted" : ""}`}
            onClick={(event) => {
              event.stopPropagation();
              onSelectDirection(direction.id);
            }}
          >
            <h3>{direction.title}</h3>
            <p className="statement">{direction.statement}</p>
            <div className="chipRow compact">
              {direction.keywords.map((keyword) => (
                <span key={keyword}>{keyword}</span>
              ))}
            </div>
            <p>
              <strong>Pros:</strong> {direction.pros}
            </p>
            <p>
              <strong>Trade-off:</strong> {direction.tradeoff}
            </p>
            <p className="recommendation">{direction.recommendation}</p>
          </section>
        ))}
      </div>
    </article>
  );
}
