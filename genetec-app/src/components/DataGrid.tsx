import { type EventRecord }  from "../types/global";

type DataGridProps = {
  data: EventRecord[];
};

type ColumnKey = Exclude<keyof EventRecord, "id">;

type Column = {
  accessor: ColumnKey;
  label: string;
};

const columns = [
  { accessor: "title", label: "Title" },
  { accessor: "date", label: "Date" },
  { accessor: "description", label: "Description" },
] satisfies readonly Column[];

const DataGrid = ({ data }: DataGridProps ) =>
{
   
   return (
      <table>
      <thead>
         <tr>
            {columns.map((column) => (
               <th key={column.accessor}>
                  {column.label}
               </th>
            ))}
         </tr>
      </thead>
      <tbody>
      {
         data.map((event) => (
            <tr key={event.id}>
               {columns.map((column) => {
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

export default DataGrid;