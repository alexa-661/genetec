import { useMemo, useState } from "react";
import { type Column, type ColumnKey, type EventRecord } from "../types/global";
import VisibilityDetails from "./VisibilityDetails";
import Table from "./Table";
import Pagination from "./Pagination";

type DataGridProps = {
  data: EventRecord[];
  loading?: boolean;
  error?: string | null;
};

const DEFAULT_PAGE_SIZE = 10;


const columnData: Column[] =
[
  { accessor: "title", label: "Title", visible: true },
  { accessor: "date", label: "Date", visible: true },
  { accessor: "description", label: "Description", visible: true },
];

type SortState = {
   accessor: ColumnKey;
   loading?: boolean;
   error?: string | null;
} | null;

const DataGrid = ({ data, loading = false, error = null }: DataGridProps ) =>
{
   const [columns, setColumns] = useState<Column[]>(columnData);
   const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
   const [currentPage, setCurrentPage] = useState(1);
   const [sort, setSort] = useState<SortState>(null);

   const sortedData = useMemo(() => {
      if (sort === null)
      {
         return data;
      }
   
      const sorted = [...data].sort((a, b) =>
      { 
         switch (sort?.accessor)
         {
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
      return sorted;
   }, [data, sort]);

   const paginatedData = useMemo(() => {
      return sortedData.slice((currentPage - 1) * pageSize, currentPage * pageSize);
   }, [sortedData, currentPage, pageSize]);

   const setIsColumnVisible = (accessor: string, visible: boolean) =>
   {
      console.log(`Setting visibility for column ${accessor} to ${visible}`);
      setColumns(prevState =>
         prevState.map(column =>
            column.accessor === accessor ? { ...column, visible } : column
         )
      );
   }

   const onSortData = (accessor: ColumnKey) => {
      setSort((current) =>
         current?.accessor === accessor ? null : { accessor },
      );
      setCurrentPage(1);
   };

   if (loading) return <p role="status">Loading events...</p>;
   if (error) return <p role="alert">{error}</p>;
   if (data.length === 0) return <p>No events to display.</p>;

   return (
      <>
         <VisibilityDetails columns={columns} setIsColumnVisible={setIsColumnVisible} />
         <div style={{ margin: "1rem"}}>
            <Table data={paginatedData} columns={columns} onSortData={onSortData} />
            <Pagination
               currentPage={currentPage}
               totalItems={data.length}
               pageSize={pageSize}
               onPageChange={setCurrentPage}
               onPageSizeChange={setPageSize}
            />
         </div>
      </>
   )
};

export default DataGrid;