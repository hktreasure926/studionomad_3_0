import type { CustomBoardKind, ToolRailSelection } from "../../../lib/types";

type ToolRailProps = {
  selectedTool: ToolRailSelection;
  onSelectTool: (selection: ToolRailSelection) => void;
  showAddBoardMenu: boolean;
  onToggleAddBoardMenu: () => void;
  onAddBoard: (kind: CustomBoardKind) => void;
};

const toolItems: Array<{
  label: string;
  value: ToolRailSelection;
  glyph: string;
}> = [
  { label: "Layout mode", value: "layout", glyph: "L" },
  { label: "Annotate mode", value: "annotate", glyph: "N" },
  { label: "Layers mode", value: "layers", glyph: "Y" },
  { label: "Present mode", value: "present", glyph: "P" }
];

const customBoardKinds: Array<{ label: string; value: CustomBoardKind }> = [
  { label: "Custom Note", value: "custom-note" },
  { label: "Extra Reference", value: "extra-reference" },
  { label: "Client Comment", value: "client-comment" },
  { label: "Sketch", value: "sketch" }
];

export default function ToolRail({
  selectedTool,
  onSelectTool,
  showAddBoardMenu,
  onToggleAddBoardMenu,
  onAddBoard
}: ToolRailProps) {
  return (
    <aside className="toolRail" aria-label="Tool rail">
      <span className="toolRailGlyph">A</span>
      {toolItems.map((item) => (
        <button
          key={item.value}
          className={`toolButton ${selectedTool === item.value ? "active" : ""}`}
          type="button"
          aria-label={item.label}
          aria-pressed={selectedTool === item.value}
          onClick={() => onSelectTool(item.value)}
        >
          {item.glyph}
        </button>
      ))}
      <button
        className="toolButton add"
        type="button"
        aria-label="Add board"
        onClick={onToggleAddBoardMenu}
      >
        +
      </button>
      {showAddBoardMenu ? (
        <div className="toolRailMenu">
          {customBoardKinds.map((item) => (
            <button
              key={item.value}
              type="button"
              className="toolRailMenuButton"
              onClick={() => onAddBoard(item.value)}
            >
              {item.label}
            </button>
          ))}
        </div>
      ) : null}
    </aside>
  );
}
