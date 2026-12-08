import { View } from "../types/global";

type NavProps =
{
  activeView: View;
  onActiveViewChange: (view: View) => void;
};

const viewButtonStyle = (active: boolean) =>
({
   padding: "0.5rem 0.75rem",
   border: `1px solid ${active ? "var(--accent-border)" : "var(--border)"}`,
   borderRadius: "4px",
   background: active ? "var(--accent-bg)" : "transparent",
   color: active ? "#000" : "var(--text)",
   cursor: "pointer",
});

const NavBar = ({activeView, onActiveViewChange} : NavProps) =>
{
   return (
      <nav aria-label="Choose a view" style={{ display: "flex", gap: "0.5rem" }}>
         <button
            type="button"
            aria-pressed={activeView === View.Timeline}
            onClick={() => onActiveViewChange(View.Timeline)}
            style={viewButtonStyle(activeView === View.Timeline)}
         >
            Timeline
         </button>
         <button
            type="button"
            aria-pressed={activeView === View.Grid}
            onClick={() => onActiveViewChange(View.Grid)}
            style={viewButtonStyle(activeView === View.Grid)}
         >
            Data Grid
         </button>
      </nav>
   )
}

export default NavBar;