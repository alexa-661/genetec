
type PaginationProps = {
  currentPage: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
};

const PAGINATION_SIZES = [5, 10, 20, 50];

const Pagination = ({ currentPage, totalItems, pageSize, onPageChange, onPageSizeChange }: PaginationProps) =>
{
   const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
   const firstItem = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1;
   const lastItem = Math.min(currentPage * pageSize, totalItems);

   return (
      <nav aria-label="Pagination">
         <button
         type="button"
         onClick={() => onPageChange(currentPage - 1)}
         disabled={currentPage <= 1}
         >
            Previous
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
               value={pageSize}
               onChange={(event) => onPageSizeChange(Number(event.target.value))}
            >
               {PAGINATION_SIZES.map((size) => (
                  <option key={size} value={size}>{size}</option>
               ))}
         </select>
      </label>
    </nav>
   )

}

export default Pagination;