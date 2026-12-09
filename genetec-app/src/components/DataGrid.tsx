import { useMemo, useState } from "react";
import { SortDirection, type Column, type ColumnKey, type EventRecord, type SortState } from "../types/global";
import VisibilityDetails from "./ColumnVisibility";
import Table from "./Table";
import Pagination from "./Pagination";
import { PAGINATION_SIZES } from "../constants/constants";

type DataGridProps = {
  events: EventRecord[];
  loading: boolean;
  error: string | null;
};


const columnData: Column[] =
[
  { accessor: "title", label: "Title", visible: true },
  { accessor: "date", label: "Date", visible: true },
  { accessor: "description", label: "Description", visible: true },
];

const textCollator = new Intl.Collator(undefined, { sensitivity: "base" });

const DataGrid = ({ events, loading, error }: DataGridProps ) =>
{
   const [columns, setColumns] = useState<Column[]>(columnData);
   const [pageSize, setPageSize] = useState(PAGINATION_SIZES[0]);
   const [currentPage, setCurrentPage] = useState(1);
   const [sort, setSort] = useState<SortState>(null);
   const [filters, setFilters] = useState<Record<ColumnKey, string>>({
      title: "",
      date: "",
      description: "",
   });

   const filteredData = useMemo(() =>
   {
      if (filters.title.length === 0 && filters.date.length === 0 && filters.description.length === 0)
      {
         return events;
      }

      const titleFilter = filters.title.trim().toLocaleLowerCase();
      const dateFilter = filters.date.trim().toLocaleLowerCase();
      const descriptionFilter = filters.description.trim().toLocaleLowerCase();

      return events.filter((event) =>
         (!titleFilter || event.title.toLocaleLowerCase().includes(titleFilter)) &&
         (!dateFilter || event.date.toLocaleString().toLocaleLowerCase().includes(dateFilter)) &&
         (!descriptionFilter || event.description.toLocaleLowerCase().includes(descriptionFilter))
      );
   }, [events, filters]);

   const sortedData = useMemo(() => {
      if (sort === null)
      {
         return filteredData;
      }
   
      const sorted = [...filteredData].sort((a, b) =>
      { 
         switch (sort?.accessor)
         {
            case "title":
               if (sort?.direction === SortDirection.Ascending)
               {
                  return textCollator.compare(a.title.trim(), b.title.trim());
               }
               else
               {
                  return textCollator.compare(b.title.trim(), a.title.trim());
               }
            case "date":
               if (sort?.direction === SortDirection.Ascending)
               {
                  return a.date.getTime() - b.date.getTime();
               }
               else
               {
                  return b.date.getTime() - a.date.getTime();
               }
            case "description":
               if (sort?.direction === SortDirection.Ascending)
               {
                  return textCollator.compare(a.description.trim(), b.description.trim());
               }
               else
               {
                  return textCollator.compare(b.description.trim(), a.description.trim());
               }
            default:
               return 0;
         }
      });
      return sorted;
   }, [filteredData, sort]);

   const paginatedData = sortedData.slice((currentPage - 1) * pageSize, currentPage * pageSize);

   const handleFilterChange = (accessor: ColumnKey, value: string) =>
   {
      setFilters((prevState) => ({ ...prevState, [accessor]: value }));
      setCurrentPage(1);
   }

   const handleColumnVisibilityChange = (accessor: ColumnKey, visible: boolean) =>
   {
      setColumns(prevState =>
         prevState.map(column =>
            column.accessor === accessor ? { ...column, visible } : column
         )
      );
      if (!visible)
      {
         setFilters((prevState) => ({ ...prevState, [accessor]: "" }));
      }
      setCurrentPage(1);
   }

   const handleSortDataChange = (accessor: ColumnKey) => {
      setSort((current) => {
         if (current?.accessor === accessor)
         {
            return { accessor, direction: current.direction === SortDirection.Ascending ? SortDirection.Descending : SortDirection.Ascending }
         }
         else
         {
            return { accessor, direction: SortDirection.Ascending }
         }
      });
      setCurrentPage(1);
   };

   if (loading) return <p role="status">Loading events...</p>;
   if (error) return <p role="alert">{error}</p>;
   if (events.length === 0) return <p>No events to display.</p>;

   return (
      <>
         <h2>Data Grid</h2>
         <VisibilityDetails columns={columns} onColumnVisibilityChange={handleColumnVisibilityChange} />
         <div style={{ margin: "1rem"}}>
            {filteredData.length === 0 && <div role="status" style={{margin: "1rem"}}><p>No events match your filters.</p></div>}
            <Table
               data={paginatedData}
               columns={columns}
               onSortDataChange={handleSortDataChange}
               sort={sort}
               filters={filters}
               onFilterChange={handleFilterChange}
            />
            <Pagination
               currentPage={currentPage}
               totalItems={filteredData.length}
               pageSize={pageSize}
               onPageChange={setCurrentPage}
               onPageSizeChange={setPageSize}
            />
         </div>
      </>
   )
};

export default DataGrid;