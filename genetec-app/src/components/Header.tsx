import { type RefObject } from "react";
import type { View } from "../types/global";
import NavBar from "./NavBar";

type HeaderProps =
{
   activeView: View,
   onActiveViewChange: (view: View) => void;
   formDialogRef: RefObject<HTMLDialogElement | null>
   loading: boolean;
   error: string | null;
};

const Header = ({activeView, onActiveViewChange, formDialogRef, loading, error} : HeaderProps) =>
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
               className="outline-button"
               disabled={loading || error !== null ? true : false}
            >
               New Event
            </button>
         </div>
      </header>
   );
};

export default Header;