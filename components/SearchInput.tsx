import { Search } from "lucide-react";

const SearchInput = ({
  open,
  onOpenChange,
  onChange,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onChange: (v: string) => void;
}) => {
  return (
    <div
      className={`relative transition-all duration-300 ${
        open ? "w-64" : "w-10"
      }`}
    >
      {open ? (
        <input
          type="text"
          placeholder="Search..."
          className="w-full bg-secondary text-foreground px-4 py-2 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          autoFocus
          onBlur={() => onOpenChange(false)}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <button
          onClick={() => onOpenChange(true)}
          className="p-2 text-muted-foreground hover:text-primary"
        >
          <Search className="w-5 h-5" />
        </button>
      )}
    </div>
  );
};

export default SearchInput;
