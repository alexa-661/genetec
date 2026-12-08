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
         className="app-header"
      >
         <h1
            className="app-header-title"
         >
            Genetec Interview Demo
         </h1>
         <div className="app-header-controls">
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