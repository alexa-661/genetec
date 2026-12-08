import type { RefObject } from "react";
import type { View } from "../types/global";
import NavBar from "./NavBar";

type HeaderProps =
{
   activeView: View,
   onActiveViewChange: (view: View) => void;
   formDialogRef: RefObject<HTMLDialogElement | null>
};

const Header = ({activeView, onActiveViewChange, formDialogRef} : HeaderProps) =>
{
   return (
      <header
         style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1rem",
            flexWrap: "wrap",
            padding: "1rem",
            borderBottom: "1px solid var(--border)",
            background: "var(--nav-bg)",
         }}
      >
         <h1
            style={{
               margin: 0,
               fontSize: "2rem",
               whiteSpace: "nowrap",
            }}
         >
            Genetec Interview Demo
         </h1>
         <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap" }}>
            <NavBar activeView={activeView} onActiveViewChange={onActiveViewChange} />
            <button
               type="button"
               onClick={() => formDialogRef.current?.showModal()}
               style={{
                  padding: "0.5rem 0.75rem",
                  border: "1px solid var(--accent-border)",
                  borderRadius: "4px",
                  background: "transparent",
                  color: "var(--accent)",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
               }}
            >
               New Event
            </button>
         </div>
      </header>
   );
};

export default Header;