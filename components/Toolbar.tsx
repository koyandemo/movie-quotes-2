import CategoryDropdown from "./CategoryDropdown";
import SearchInput from "./SearchInput";

type ToolbarProps = {
  activeView: "movies" | "quotes";
  setActiveView: (view: "movies" | "quotes") => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  onSearch: (value: string) => void;
  activeCategory: string;
  onCategoryChange: (category: string) => void;
};

const Toolbar = ({
  activeView,
  setActiveView,
  searchOpen,
  setSearchOpen,
  onSearch,
  activeCategory,
  onCategoryChange,
}: ToolbarProps) => {
  return (
    <div className="flex justify-end gap-3 my-20">
      {/* View Toggle */}
      <div className="bg-gray-200 p-1 rounded-lg inline-flex">
        {(["movies", "quotes"] as const).map((view) => (
          <button
            key={view}
            onClick={() => setActiveView(view)}
            className={`px-6 rounded-md text-sm font-medium transition-all ${
              activeView === view
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            {view === "movies" ? "Movies" : "Quotes"}
          </button>
        ))}
      </div>

      {/* Search + Category */}
      <div className="flex items-center gap-2 md:gap-4">
        <SearchInput
          open={searchOpen}
          onOpenChange={setSearchOpen}
          onChange={onSearch}
        />

        <CategoryDropdown
          activeCategory={activeCategory}
          onChange={onCategoryChange}
        />
      </div>
    </div>
  );
};

export default Toolbar;