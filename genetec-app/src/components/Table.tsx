import { SortDirection, type EventRecord, type ColumnKey, type Column, type SortState }  from "../types/global";

type DataGridProps =
{
   data: EventRecord[];
   columns: Column[];
   onSortDataChange: (accessor: ColumnKey) => void;
   sort: SortState;
   filters: Record<ColumnKey, string>;
   onFilterChange: (accessor: ColumnKey, value: string) => void;
};

const Table = ({ data, columns, onSortDataChange, sort, filters, onFilterChange }: DataGridProps ) =>
{
   return (
      <table style={{textAlign: "left", border: "1px solid #ccc", padding: "1rem", borderRadius: "4px", width: "100%" }}>
      <thead>
         <tr>
            {columns.filter((column) => (column.visible)).map((column) =>
            {
               const isSorted = sort?.accessor === column.accessor;
               const ariaSort = !isSorted || !sort ? "none" : (sort.direction === SortDirection.Ascending ? "ascending" : "descending");
               return (
                  <th
                     key={column.accessor}
                     id={`column-header-${column.accessor}`}
                     scope="col"
                     aria-label={column.label}
                     className={column.accessor === "description" ? "description-column-hidden-mobile" : undefined}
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
                           aria-label={`Sort by ${column.label}`}
                           onClick={() => onSortDataChange(column.accessor)}
                        >
                           { isSorted ? `Sort ${sort.direction === SortDirection.Ascending ? "↑" : "↓"}` : "Sort" }
                        </button>
                     </div>
                     <label htmlFor={`filter-${column.accessor}`} className="sr-only">
                        Filter by {column.label}
                     </label>
                     <input
                        id={`filter-${column.accessor}`}
                        type="search"
                        placeholder="Filter"
                        value={filters[column.accessor]}
                        onChange={(event) => onFilterChange(column.accessor, event.target.value)}
                        style={{ width: "100%", marginTop: "0.5rem" }}
                     />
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
                        headers={`column-header-${column.accessor}`}
                        className={column.accessor === "description" ? "description-column-hidden-mobile" : undefined}
                        style={{
                           padding: "0.5rem 1rem",
                           verticalAlign: "top",
                           overflowWrap: column.accessor === "title" || column.accessor === "description" ? "anywhere" : undefined
                        }}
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