import type { CSSProperties } from "react";

import type { ProjectAnalysis } from "../../../../lib/types";

type AnalysisBoardProps = {
  analysis: ProjectAnalysis;
  isActive: boolean;
  onActivate: () => void;
  onFocus: () => void;
  style?: CSSProperties;
};

export default function AnalysisBoard({
  analysis,
  isActive,
  onActivate,
  onFocus,
  style
}: AnalysisBoardProps) {
  return (
    <article
      className={`boardCard analysisBoard ${isActive ? "boardCardActive" : ""}`}
      onClick={onActivate}
      style={style}
    >
      <div className="boardMeta">Analysis Board</div>
      <button
        type="button"
        className="boardFocusButton"
        onClick={(event) => {
          event.stopPropagation();
          onFocus();
        }}
      >
        Focus
      </button>
      <h3>AI Reading</h3>
      <p>{analysis.summary}</p>
      <div className="analysisColumns">
        <div>
          <strong>Tensions</strong>
          <ul>
            {analysis.tensions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <strong>Trade-offs</strong>
          <ul>
            {analysis.tradeoffs.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="chipRow compact">
        {analysis.safeObservations.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
    </article>
  );
}
