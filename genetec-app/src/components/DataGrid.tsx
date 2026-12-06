import { useState } from "react";
import { type Column, type EventRecord } from "../types/global";
import VisibilityDetails from "./VisibilityDetails";
import Table from "./Table";

type DataGridProps = {
  data: EventRecord[];
};

const columnData: Column[] =
[
  { accessor: "title", label: "Title", visible: true },
  { accessor: "date", label: "Date", visible: true },
  { accessor: "description", label: "Description", visible: true },
];

const DataGrid = ({ data }: DataGridProps ) =>
{
   const [columns, setColumns] = useState<Column[]>(columnData);

   const setIsColumnVisible = (accessor: string, visible: boolean) =>
   {
      console.log(`Setting visibility for column ${accessor} to ${visible}`);
      setColumns(prevState =>
         prevState.map(column =>
            column.accessor === accessor ? { ...column, visible } : column
         )
      );
   }

   return (
      <>
         <VisibilityDetails columns={columns} setIsColumnVisible={setIsColumnVisible} />
         <Table data={data} columns={columns} />
      </>
   )
};

export default DataGrid;