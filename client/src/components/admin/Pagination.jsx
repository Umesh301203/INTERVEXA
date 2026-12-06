import { ChevronLeft, ChevronRight } from 'lucide-react';

export function Pagination({ pagination, onPageChange }) {
  if (!pagination || pagination.total === 0) return null;
  const { page, pages, total } = pagination;

  return (
    <div className="admin-pagination">
      <span className="admin-pagination-info">
        Page {page} of {pages} ({total} total)
      </span>

      <div className="admin-pagination-btns">
        <button
          type="button"
          className="admin-secondary-btn"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          <ChevronLeft size={16} aria-hidden="true" />
          <span>Previous</span>
        </button>
        <button
          type="button"
          className="admin-secondary-btn"
          disabled={page >= pages}
          onClick={() => onPageChange(page + 1)}
        >
          <span>Next</span>
          <ChevronRight size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
