import type { ToolRailSelection } from "../../../lib/types";

type ToolRailProps = {
  selectedTool: ToolRailSelection;
  onSelectTool: (selection: ToolRailSelection) => void;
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

export default function ToolRail({ selectedTool, onSelectTool }: ToolRailProps) {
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
      <button className="toolButton add" type="button" aria-label="Add board">
        +
      </button>
    </aside>
  );
}
