type BriefBoardProps = {
  title: string;
  summary: string;
  keywords: string[];
  isActive: boolean;
  onActivate: () => void;
  onFocus: () => void;
};

export default function BriefBoard({
  title,
  summary,
  keywords,
  isActive,
  onActivate,
  onFocus
}: BriefBoardProps) {
  return (
    <article
      className={`boardCard briefBoard ${isActive ? "boardCardActive" : ""}`}
      onClick={onActivate}
    >
      <div className="boardMeta">Architectural Brief</div>
      <button type="button" className="boardFocusButton" onClick={(event) => {
        event.stopPropagation();
        onFocus();
      }}>
        Focus
      </button>
      <h2>{title}</h2>
      <p>{summary}</p>
      <div className="chipRow">
        {keywords.map((keyword) => (
          <span key={keyword}>{keyword}</span>
        ))}
      </div>
    </article>
  );
}
