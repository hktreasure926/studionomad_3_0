type TopNavProps = {
  projectName: string;
  onToggleDrawer: () => void;
  isDrawerOpen: boolean;
};

export default function TopNav({ projectName, onToggleDrawer, isDrawerOpen }: TopNavProps) {
  return (
    <header className="topNav">
      <div className="brand">StudioNomad 3.0</div>
      <nav className="topNavLinks" aria-label="Primary">
        <a href="#workspace" className="active">
          Workspace
        </a>
        <a href="#profile">Studio</a>
        <a href="#archive">Archive</a>
      </nav>
      <div className="topNavActions">
        <button
          type="button"
          className={`drawerToggle ${isDrawerOpen ? "active" : ""}`}
          onClick={onToggleDrawer}
        >
          Drawer
        </button>
        <div className="avatar" aria-label={projectName}>
          SN
        </div>
      </div>
    </header>
  );
}
