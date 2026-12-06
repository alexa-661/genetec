import { useState } from "react";
import { type EventRecord, type ColumnKey, type Column }  from "../types/global";

type DataGridProps = {
  data: EventRecord[];
  columns: Column[];
};

const Table = ({ data, columns }: DataGridProps ) =>
{
   const [sortedData, setSortedData] = useState(data);

   const onSortData = (columnKey: ColumnKey) =>
   {
      const sorted = [...sortedData].sort((a, b) =>
      { 
         switch (columnKey) {
            case "title":
               return a.title.localeCompare(b.title);
            case "date":
               return a.date.getTime() - b.date.getTime();
            case "description":
               return a.description.localeCompare(b.description);
            default:
               return 0;
         }
      }); 
      setSortedData(sorted);
   }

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
         sortedData.map((event) => (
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