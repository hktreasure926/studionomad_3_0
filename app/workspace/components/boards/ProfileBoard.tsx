type ProfileBoardProps = {
  title: string;
  bullets: string[];
  isActive: boolean;
  onActivate: () => void;
  onFocus: () => void;
};

export default function ProfileBoard({
  title,
  bullets,
  isActive,
  onActivate,
  onFocus
}: ProfileBoardProps) {
  return (
    <article
      className={`boardCard profileBoard ${isActive ? "boardCardActive" : ""}`}
      onClick={onActivate}
    >
      <div className="boardMeta">Studio Profile</div>
      <button type="button" className="boardFocusButton" onClick={(event) => {
        event.stopPropagation();
        onFocus();
      }}>
        Focus
      </button>
      <h3>{title}</h3>
      <ul>
        {bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
    </article>
  );
}
