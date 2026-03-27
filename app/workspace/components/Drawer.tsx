import type { StudioProfile } from "../../../lib/types";

type DrawerProps = {
  isOpen: boolean;
  activeProfile: StudioProfile;
  activeProfileId: string | null;
  profiles: StudioProfile[];
  readiness: string;
  onSelectProfile: (profileId: string) => void;
  onClose: () => void;
};

export default function Drawer({
  isOpen,
  activeProfile,
  activeProfileId,
  profiles,
  readiness,
  onSelectProfile,
  onClose
}: DrawerProps) {
  return (
    <aside className={`workspaceDrawer ${isOpen ? "open" : ""}`} aria-label="Drawer">
      <div className="drawerHeader">
        <div>
          <p className="eyebrow">Drawer</p>
          <h3>Studio Context</h3>
        </div>
        <button type="button" className="ghostButton" onClick={onClose}>
          Close
        </button>
      </div>
      <div className="drawerActiveCard">
        <p className="eyebrow">Active Profile</p>
        <strong>{activeProfile.name}</strong>
        <p>{activeProfile.summary}</p>
        <div className="chipRow compact">
          {activeProfile.keywords.slice(0, 3).map((keyword) => (
            <span key={keyword}>{keyword}</span>
          ))}
        </div>
        <p className="drawerMeta">
          {activeProfile.version.label} · Readiness: {readiness}
        </p>
      </div>
      <div className="drawerList">
        {profiles.map((profile) => (
          <button
            key={profile.id}
            type="button"
            className={`drawerCard ${activeProfileId === profile.id ? "active" : ""}`}
            onClick={() => onSelectProfile(profile.id)}
          >
            <strong>{profile.name}</strong>
            <p>{profile.summary}</p>
            <p className="drawerMeta">{profile.version.label}</p>
          </button>
        ))}
      </div>
    </aside>
  );
}
