import React, { useState, useRef, useEffect } from "react";
import { FaSortAmountDown } from "react-icons/fa";
import { FiChevronDown } from "react-icons/fi";

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A5A1E] dark:focus-visible:outline-[#D4B27A]";

const SORT_OPTIONS = [
  { value: "", label: "Default", icon: "↻" },
  { value: "price-low", label: "Price: Low to High", icon: "↑" },
  { value: "price-high", label: "Price: High to Low", icon: "↓" },
  { value: "rating", label: "Highest Rated", icon: "★" },
  { value: "popular", label: "Most Popular", icon: "⚡" },
];

function SortingFilter({ handleSorting, currentSort = "" }) {
  const [isOpen, setIsOpen] = useState(false);
  const btnRef = useRef(null);
  const menuRef = useRef(null);

  const currentLabel =
    SORT_OPTIONS.find((opt) => opt.value === currentSort)?.label || "Sort by";

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        isOpen &&
        btnRef.current &&
        !btnRef.current.contains(e.target) &&
        menuRef.current &&
        !menuRef.current.contains(e.target)
      ) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleSelect = (value) => {
    handleSorting(value);
    setIsOpen(false);
  };

  return (
    <div className="relative inline-block w-full sm:w-auto">
      <button
        ref={btnRef}
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        aria-label="Sort products"
        className={`flex w-full sm:min-w-[210px] items-center gap-2.5 rounded-xl border px-4 py-2.5 text-sm transition-all ${focus}
          bg-white dark:bg-white/5
          border-[#2B1511]/10 dark:border-[#C9A66B]/20
          text-[#2B1511] dark:text-[#f3e5d8]
          hover:border-[#8A5A1E]/50 dark:hover:border-[#D4B27A]/60
          hover:shadow-md dark:hover:shadow-[#2B1511]/40`}
      >
        <FaSortAmountDown className="shrink-0 text-[#8A5A1E] dark:text-[#D4B27A]" />
        <span className="flex-1 text-left font-medium whitespace-nowrap">
          {currentLabel}
        </span>
        <FiChevronDown
          className={`shrink-0 text-[#2B1511]/60 dark:text-[#f3e5d8]/60 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40 lg:hidden"
            onClick={() => setIsOpen(false)}
          />
          <div
            ref={menuRef}
            role="menu"
            className="absolute right-0 lg:left-0 top-full z-50 mt-2 w-full min-w-[220px] overflow-hidden rounded-xl border border-[#2B1511]/10 bg-white py-1.5 shadow-xl dark:border-[#C9A66B]/20 dark:bg-[#2B1511]"
          >
            {SORT_OPTIONS.map((option) => {
              const isSelected = currentSort === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="menuitem"
                  onClick={() => handleSelect(option.value)}
                  className={`flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm transition-colors ${focus} ${
                    isSelected
                      ? "bg-[#8A5A1E]/10 font-medium text-[#8A5A1E] dark:bg-[#D4B27A]/15 dark:text-[#D4B27A]"
                      : "text-[#2B1511] hover:bg-[#2B1511]/5 dark:text-[#f3e5d8] dark:hover:bg-white/5"
                  }`}
                >
                  <span className="w-5 shrink-0 text-center text-base">
                    {option.icon}
                  </span>
                  <span className="flex-1 whitespace-nowrap">
                    {option.label}
                  </span>
                  {isSelected && (
                    <span className="text-[#8A5A1E] dark:text-[#D4B27A]">✓</span>
                  )}
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

export default SortingFilter;