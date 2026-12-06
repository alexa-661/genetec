import type { Column } from "../types/global";

type VisibilityDetailsProps =
{
  columns: Column[];
  setIsColumnVisible: (accessor: string, visible: boolean) => void;
};

const VisibilityDetails = ({ columns, setIsColumnVisible }: VisibilityDetailsProps) => {
   return (
      <details className="column-visibility">
      <summary>Visibility</summary>
         <fieldset>
            <legend>Columns</legend>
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
      </details>
   )
};

export default VisibilityDetails;
