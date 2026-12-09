import type { Column, ColumnKey } from "../types/global";

type VisibilityDetailsProps =
{
  columns: Column[];
  onColumnVisibilityChange: (accessor: ColumnKey, visible: boolean) => void;
};

const VisibilityDetails = ({ columns, onColumnVisibilityChange }: VisibilityDetailsProps) => {
   return (
      <fieldset className="mobile-center-visibility" style={{ width: "fit-content", maxWidth: "100%", marginLeft: "auto" }}>
         <legend>Visible Columns</legend>
         { columns.map((column) => (
               <label
                  key={column.accessor}
                  className={column.accessor === "description" ? "description-column-hidden-mobile" : undefined}
               >
               <input
                  type="checkbox"
                  checked={column.visible}
                  onChange={() => onColumnVisibilityChange(column.accessor, !column.visible)}
               />
               {column.label}
               </label>
         ))}
      </fieldset>
   )
};

export default VisibilityDetails;
