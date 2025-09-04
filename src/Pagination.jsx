import React from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useTheme } from "./useTheme";

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const { colors } = useTheme();

  if (totalPages <= 1) return null;

  const generatePageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) pages.push(i);
        pages.push("...");
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push("...");
        for (let i = totalPages - 3; i <= totalPages; i++) pages.push(i);
      } else {
        pages.push(1);
        pages.push("...");
        for (let i = currentPage - 1; i <= currentPage + 1; i++) pages.push(i);
        pages.push("...");
        pages.push(totalPages);
      }
    }

    return pages;
  };

  const pageNumbers = generatePageNumbers();

  // Use styles from ThemeContext
  const activeButtonStyle = colors.pagination.active(colors);
  const inactiveButtonStyle = colors.pagination.inactive(colors);
  const disabledButtonStyle = colors.pagination.disabled(colors);

  return (
    <div className="flex justify-center items-center mt-8 mb-2 gap-1">
      {/* Previous button */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        style={currentPage === 1 ? disabledButtonStyle : inactiveButtonStyle}
        className="hover:opacity-80 disabled:hover:opacity-50">
        <FaChevronLeft size={12} />
      </button>

      {/* Page numbers */}
      {pageNumbers.map((page, index) =>
        page === "..." ? (
          <span
            key={`ellipsis-${index}`}
            style={{
              padding: "8px 4px",
              color: colors.secondaryText,
              fontSize: "14px",
            }}>
            ...
          </span>
        ) : (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            style={
              page === currentPage ? activeButtonStyle : inactiveButtonStyle
            }
            className="hover:opacity-80">
            {page}
          </button>
        )
      )}

      {/* Next button */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        style={
          currentPage === totalPages ? disabledButtonStyle : inactiveButtonStyle
        }
        className="hover:opacity-80 disabled:hover:opacity-50">
        <FaChevronRight size={12} />
      </button>
    </div>
  );
};

export default Pagination;
