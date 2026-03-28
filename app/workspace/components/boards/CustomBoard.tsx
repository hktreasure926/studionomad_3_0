import type { CSSProperties } from "react";

import type { CustomBoard } from "../../../../lib/types";

type CustomBoardProps = {
  board: CustomBoard;
  isActive: boolean;
  onActivate: () => void;
  onFocus: () => void;
  style?: CSSProperties;
};

export default function CustomBoard({
  board,
  isActive,
  onActivate,
  onFocus,
  style
}: CustomBoardProps) {
  return (
    <article
      className={`boardCard customBoard ${isActive ? "boardCardActive" : ""}`}
      onClick={onActivate}
      style={style}
    >
      <div className="boardMeta">{board.kind.replace("-", " ")}</div>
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
      <h3>{board.title}</h3>
      <p>{board.summary}</p>
      <ul>
        {board.bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
    </article>
  );
}
