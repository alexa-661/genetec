import { PAGINATION_SIZES } from "../constants/constants";

type PaginationProps = {
  currentPage: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
};

const Pagination = ({ currentPage, totalItems, pageSize, onPageChange, onPageSizeChange }: PaginationProps) =>
{
   const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
   const firstItem = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1;
   const lastItem = Math.min(currentPage * pageSize, totalItems);
   const pageSizes = PAGINATION_SIZES.filter((size) => size < totalItems);
   if (pageSizes.length === 0 && totalItems > 0)
   {
      pageSizes.push(totalItems);
   }
   const selectedPageSize = pageSizes.includes(pageSize) ? pageSize : pageSizes[pageSizes.length - 1];

   return (
      <nav
         aria-label="Pagination"
         style={{
            display: "flex",
            justifyContent: "space-around",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "0.75rem",
            width: "75%",
            margin: "1rem auto",
         }}
      >
         <button
            type="button"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage <= 1}
         >
            Prev
         </button>

         <span aria-live="polite">
            {firstItem}–{lastItem} of {totalItems} · Page {currentPage} of {totalPages}
         </span>

         <button
            type="button"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage >= totalPages}
         >
            Next
         </button>

         <label>
            Items per page
            <select
               value={selectedPageSize}
               onChange={(event) => onPageSizeChange(Number(event.target.value))}
               className="outline-button"
               style={{ margin: "0 1rem" }}
            >
               {pageSizes.map((size) => (
                  <option key={size} value={size}>{size}</option>
               ))}
         </select>
      </label>
    </nav>
   )

}

export default Pagination;