"use client";

import {
  LeftOutlined,
  RightOutlined,
  DoubleLeftOutlined,
  DoubleRightOutlined,
} from "@ant-design/icons";

interface TodoPaginationProps {
  currentPage: number;
  totalPages: number;
  totalTodos: number;
  isLoading?: boolean;
  onPageChange: (page: number) => void;
}

export default function TodoPagination({
  currentPage,
  totalPages,
  totalTodos,
  isLoading = false,
  onPageChange,
}: TodoPaginationProps) {
  if (totalPages <= 1) return null;

  // Build visible page numbers with ellipsis logic
  function getPageNumbers(): (number | "...")[] {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    const pages: (number | "...")[] = [1];
    if (currentPage > 3) pages.push("...");
    for (
      let i = Math.max(2, currentPage - 1);
      i <= Math.min(totalPages - 1, currentPage + 1);
      i++
    ) {
      pages.push(i);
    }
    if (currentPage < totalPages - 2) pages.push("...");
    pages.push(totalPages);
    return pages;
  }

  const pages = getPageNumbers();
  const isFirst = currentPage === 1;
  const isLast = currentPage === totalPages;

  const btnBase =
    "flex items-center justify-center w-8 h-8 rounded-lg text-sm font-semibold transition-all disabled:opacity-40 disabled:cursor-not-allowed";
  const btnNav = `${btnBase} border border-gray-200 bg-white text-gray-500 hover:border-indigo-400 hover:text-indigo-600 hover:bg-indigo-50`;
  const btnPage = `${btnBase} border`;

  return (
    <div className="flex items-center justify-between pt-2">
      {/* Summary */}
      <p className="text-xs text-gray-400">
        Page{" "}
        <span className="font-semibold text-gray-600">{currentPage}</span> of{" "}
        <span className="font-semibold text-gray-600">{totalPages}</span>
        {" · "}
        <span className="font-semibold text-gray-600">{totalTodos}</span> tasks total
      </p>

      {/* Controls */}
      <div className="flex items-center gap-1">
        {/* First */}
        <button
          onClick={() => onPageChange(1)}
          disabled={isFirst || isLoading}
          className={btnNav}
          title="First page"
        >
          <DoubleLeftOutlined className="text-xs" />
        </button>

        {/* Prev */}
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={isFirst || isLoading}
          className={btnNav}
          title="Previous page"
        >
          <LeftOutlined className="text-xs" />
        </button>

        {/* Page numbers */}
        {pages.map((p, i) =>
          p === "..." ? (
            <span
              key={`ellipsis-${i}`}
              className="w-8 h-8 flex items-center justify-center text-gray-400 text-sm"
            >
              …
            </span>
          ) : (
            <button
              key={p}
              onClick={() => onPageChange(p as number)}
              disabled={isLoading}
              className={`${btnPage} ${
                p === currentPage
                  ? "bg-gray-900 border-gray-900 text-white shadow-sm"
                  : "bg-white border-gray-200 text-gray-600 hover:border-indigo-400 hover:text-indigo-600 hover:bg-indigo-50"
              }`}
            >
              {p}
            </button>
          )
        )}

        {/* Next */}
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={isLast || isLoading}
          className={btnNav}
          title="Next page"
        >
          <RightOutlined className="text-xs" />
        </button>

        {/* Last */}
        <button
          onClick={() => onPageChange(totalPages)}
          disabled={isLast || isLoading}
          className={btnNav}
          title="Last page"
        >
          <DoubleRightOutlined className="text-xs" />
        </button>
      </div>
    </div>
  );
}