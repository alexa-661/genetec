import { type EventRecord, type ColumnKey, type Column, type SortState }  from "../types/global";

type DataGridProps =
{
   data: EventRecord[];
   columns: Column[];
   onSortData: (accessor: ColumnKey) => void;
   sort: SortState
};

const Table = ({ data, columns, onSortData, sort }: DataGridProps ) =>
{
   return (
      <table style={{textAlign: "left", border: "1px solid #ccc", padding: "1rem", borderRadius: "4px", width: "100%" }}>
      <thead>
         <tr>
            {columns.filter((column) => (column.visible)).map((column) =>
            {
               const isSorted = sort?.accessor === column.accessor;
               const ariaSort = !isSorted || !sort
                  ? "none"
                  : sort.direction === "asc" ? "ascending" : "descending";
               return(
               <th
                  key={column.accessor}
                  style={{
                     padding: "0.75rem 1rem",
                     verticalAlign: "top"
                  }}
                  aria-sort={ariaSort}
               >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem" }}>
                     <span>{column.label}</span>
                     <button
                        type="button"
                        className="outline-button"
                        onClick={() => onSortData(column.accessor)}
                     >
                        { isSorted ? `Sort ${sort.direction === "asc" ? "↑" : "↓"}` : "Sort" }
                     </button>
                  </div>
               </th>
               )
            }
         )}
         </tr>
      </thead>
      <tbody>
      {
         data.map((event) => (
            <tr key={event.id}>
               {columns.filter((column) => (column.visible)).map((column) => {
                  const value = event[column.accessor];
                  return (
                     <td
                        key={column.accessor}
                        style={{ padding: "0.5rem 1rem", verticalAlign: "top" }}
                     >
                        {value instanceof Date ? value.toLocaleString() : value}
                     </td>
                  )
               })}
            </tr>
         ))
      }
      </tbody>
   </table>
   )
};

export default Table;