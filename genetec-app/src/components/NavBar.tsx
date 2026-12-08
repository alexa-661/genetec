import { View } from "../types/global";

type NavProps =
{
  activeView: View;
  onActiveViewChange: (view: View) => void;
};

const NavBar = ({activeView, onActiveViewChange} : NavProps) =>
{
   return (
      <nav aria-label="Choose a view" style={{ display: "flex", gap: "0.5rem" }}>
         <button
            type="button"
            aria-pressed={activeView === View.Timeline}
            onClick={() => onActiveViewChange(View.Timeline)}
            className="nav-button"
         >
            Timeline
         </button>
         <button
            type="button"
            aria-pressed={activeView === View.Grid}
            onClick={() => onActiveViewChange(View.Grid)}
            className="nav-button"
         >
            Data Grid
         </button>
      </nav>
   )
}

export default NavBar;