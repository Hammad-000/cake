import React, { useState, useEffect } from "react";

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A5A1E] dark:focus-visible:outline-[#D4B27A]";
const muted = "text-[#2B1511]/65 dark:text-[#f3e5d8]/65";
const line = "border-[#2B1511]/10 dark:border-[#C9A66B]/20";

const thumbClasses =
  "pointer-events-none absolute inset-0 h-full w-full appearance-none bg-transparent " +
  "[&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-[#2B1511] [&::-webkit-slider-thumb]:bg-[#D4B27A] [&::-webkit-slider-thumb]:shadow " +
  "[&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:appearance-none [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-[#2B1511] [&::-moz-range-thumb]:bg-[#D4B27A] [&::-moz-range-thumb]:shadow";

function PriceRange({ priceRange, initPriceRange, setPriceRange, isMobile }) {
  const minLimit = initPriceRange?.min ?? 0;
  const maxLimit = initPriceRange?.max ?? 10000;
  const span = Math.max(maxLimit - minLimit, 1);

  const [localMin, setLocalMin] = useState(priceRange?.min ?? minLimit);
  const [localMax, setLocalMax] = useState(priceRange?.max ?? maxLimit);

  useEffect(() => {
    setLocalMin(priceRange?.min ?? minLimit);
    setLocalMax(priceRange?.max ?? maxLimit);
  }, [priceRange, minLimit, maxLimit]);

  const handleMinChange = (e) => {
    const val = Number(e.target.value);
    if (Number.isNaN(val)) return;
    setLocalMin(Math.min(val, localMax));
  };

  const handleMaxChange = (e) => {
    const val = Number(e.target.value);
    if (Number.isNaN(val)) return;
    setLocalMax(Math.max(val, localMin));
  };

  const handleApply = () => {
    setPriceRange({
      min: localMin,
      max: localMax,
      isApplied: true,
    });
  };

  const handleReset = () => {
    setPriceRange(initPriceRange);
    setLocalMin(minLimit);
    setLocalMax(maxLimit);
  };

  const clamp = (n) => Math.min(100, Math.max(0, n));
  const minPercent = clamp(((localMin - minLimit) / span) * 100);
  const maxPercent = clamp(((localMax - minLimit) / span) * 100);

  return (
    <div className="space-y-4">
      {/* Range slider */}
      <div className="relative flex h-6 items-center">
        <div className="relative h-1.5 w-full rounded-full bg-[#2B1511]/10 dark:bg-[#C9A66B]/20">
          <div
            className="absolute top-0 h-full rounded-full bg-gradient-to-r from-[#8A5A1E] to-[#C9A66B] dark:from-[#D4B27A] dark:to-[#C9A66B]"
            style={{
              left: `${minPercent}%`,
              right: `${100 - maxPercent}%`,
            }}
          />
        </div>

        <input
          type="range"
          min={minLimit}
          max={maxLimit}
          value={localMin}
          onChange={handleMinChange}
          className={`${thumbClasses} z-20 ${focus}`}
          aria-label="Minimum price"
        />

        <input
          type="range"
          min={minLimit}
          max={maxLimit}
          value={localMax}
          onChange={handleMaxChange}
          className={`${thumbClasses} z-30 ${focus}`}
          aria-label="Maximum price"
        />
      </div>

      {/* Price inputs */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label
            htmlFor="min-price"
            className={`mb-1.5 block text-xs font-medium ${muted}`}
          >
            Min
          </label>
          <input
            id="min-price"
            type="number"
            min={minLimit}
            max={localMax}
            value={localMin}
            onChange={handleMinChange}
            className={`w-full rounded-lg border bg-white px-3 py-2 text-sm text-[#2B1511] dark:bg-[#140A07] dark:text-[#f3e5d8] ${line} ${focus}`}
          />
        </div>
        <div>
          <label
            htmlFor="max-price"
            className={`mb-1.5 block text-xs font-medium ${muted}`}
          >
            Max
          </label>
          <input
            id="max-price"
            type="number"
            min={localMin}
            max={maxLimit}
            value={localMax}
            onChange={handleMaxChange}
            className={`w-full rounded-lg border bg-white px-3 py-2 text-sm text-[#2B1511] dark:bg-[#140A07] dark:text-[#f3e5d8] ${line} ${focus}`}
          />
        </div>
      </div>

      {/* Display range */}
      <p className={`text-center text-sm font-semibold ${muted}`}>
        Rs. {localMin} - Rs. {localMax}
      </p>

      {/* Buttons */}
      <div className={`flex gap-2 pt-2 ${isMobile ? "" : ""}`}>
        <button
          type="button"
          onClick={handleApply}
          className={`flex-1 rounded-lg py-2 text-sm font-semibold transition ${focus}
            bg-[#8A5A1E] text-white hover:bg-[#a26a2a]
            dark:bg-[#D4B27A] dark:text-[#1a0d09] dark:hover:bg-[#e0c18c]`}
        >
          Apply
        </button>
        <button
          type="button"
          onClick={handleReset}
          className={`flex-1 rounded-lg border py-2 text-sm font-semibold transition ${focus} ${line}
            text-[#2B1511] hover:bg-[#2B1511]/5
            dark:text-[#f3e5d8] dark:hover:bg-white/5`}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default PriceRange;