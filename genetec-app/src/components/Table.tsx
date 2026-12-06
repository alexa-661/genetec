import { type EventRecord, type ColumnKey, type Column }  from "../types/global";

type DataGridProps = {
  data: EventRecord[];
  columns: Column[];
   onSortData: (accessor: ColumnKey) => void;
};

const Table = ({ data, columns, onSortData }: DataGridProps ) =>
{
   return (
      <table>
      <thead>
         <tr>
            {columns.filter((column) => (column.visible)).map((column) => (
               <th key={column.accessor}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem" }}>
                     <span>{column.label}</span>
                     <button onClick={() => onSortData(column.accessor)}>Sort</button>
                  </div>
               </th>
            ))}
         </tr>
      </thead>
      <tbody>
      {
         data.map((event) => (
            <tr key={event.id}>
               {columns.filter((column) => (column.visible)).map((column) => {
                  const value = event[column.accessor];
                  return (
                     <td key={column.accessor}>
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