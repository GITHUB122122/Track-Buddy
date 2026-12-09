/** Category pills. Each is a toggle button; the active one is marked with aria-pressed. */
export default function BlogFilters({ categories, active, onChange }) {
  return (
    <div role="group" aria-label="Filter articles by category" className="flex flex-wrap justify-center gap-2.5 sm:gap-3">
      {categories.map((category) => {
        const selected = category === active;
        return (
          <button
            key={category}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(category)}
            className={`min-h-11 rounded-full border px-5 text-sm font-semibold transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B441] ${
              selected
                ? "border-[#0F2A24] bg-[#0F2A24] text-white"
                : "border-[#0F2A24]/15 bg-white text-[#0F2A24] hover:border-[#0F2A24]/40"
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
