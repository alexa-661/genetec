import type { Column } from "../types/global";

type VisibilityDetailsProps =
{
  columns: Column[];
  setIsColumnVisible: (accessor: string, visible: boolean) => void;
};

const VisibilityDetails = ({ columns, setIsColumnVisible }: VisibilityDetailsProps) => {
   return (
      <fieldset className="column-visibility" style={{ width: "fit-content", maxWidth: "100%", marginLeft: "auto"}}>
         <legend>Visible Columns</legend>
         {columns.map((column) => (
               <label key={column.accessor}>
               <input
                  type="checkbox"
                  checked={column.visible}
                  onChange={() => setIsColumnVisible(column.accessor, !column.visible)}
               />
               {column.label}
               </label>
         ))}
      </fieldset>
   )
};

export default VisibilityDetails;
