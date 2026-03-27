type ModeValue = "layout" | "annotate" | "present";

type BottomModeBarProps = {
  activeMode: ModeValue;
  onChangeMode: (mode: ModeValue) => void;
};

export default function BottomModeBar({ activeMode, onChangeMode }: BottomModeBarProps) {
  return (
    <nav className="modeBar" aria-label="Mode bar">
      <button
        className={`modeButton ${activeMode === "layout" ? "active" : ""}`}
        type="button"
        onClick={() => onChangeMode("layout")}
      >
        Layout
      </button>
      <button
        className={`modeButton ${activeMode === "annotate" ? "active" : ""}`}
        type="button"
        onClick={() => onChangeMode("annotate")}
      >
        Annotate
      </button>
      <button
        className={`modeButton ${activeMode === "present" ? "active" : ""}`}
        type="button"
        onClick={() => onChangeMode("present")}
      >
        Present
      </button>
    </nav>
  );
}
