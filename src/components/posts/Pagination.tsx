interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  disabled?: boolean;
}

export default function Pagination({
  page,
  totalPages,
  onPageChange,
  disabled = false,
}: PaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  const visibleCount = 5;

  const start = Math.max(
    1,
    Math.min(
      page - Math.floor(visibleCount / 2),
      totalPages - visibleCount + 1,
    ),
  );

  const end = Math.min(totalPages, start + visibleCount - 1);

  const pages = Array.from(
    { length: end - start + 1 },
    (_, index) => start + index,
  );

  const buttonClassName =
    "rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium transition-colors hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <nav aria-label="게시글 페이지 이동" className="mt-8">
      <ul className="flex flex-wrap items-center justify-center gap-2">
        <li>
          <button
            type="button"
            onClick={() => onPageChange(page - 1)}
            disabled={disabled || page <= 1}
            className={buttonClassName}
          >
            이전
          </button>
        </li>

        {pages.map((pageNumber) => (
          <li key={pageNumber}>
            <button
              type="button"
              onClick={() => onPageChange(pageNumber)}
              disabled={disabled || pageNumber === page}
              aria-current={pageNumber === page ? "page" : undefined}
              aria-label={`${pageNumber}페이지`}
              className={`${buttonClassName} ${
                pageNumber === page
                  ? "border-gray-900 bg-gray-900 text-white"
                  : "bg-white text-gray-700"
              }`}
            >
              {pageNumber}
            </button>
          </li>
        ))}

        <li>
          <button
            type="button"
            onClick={() => onPageChange(page + 1)}
            disabled={disabled || page >= totalPages}
            className={buttonClassName}
          >
            다음
          </button>
        </li>
      </ul>
    </nav>
  );
}
