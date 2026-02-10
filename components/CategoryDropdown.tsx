import { CATEGORIES } from "@/lib/utils";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { Check, ChevronDown } from "lucide-react";

const CategoryDropdown = ({
  activeCategory,
  onChange,
}: {
  activeCategory: string;
  onChange: (category: string) => void;
}) => {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button className="inline-flex items-center gap-2 h-10 px-4 rounded-md border bg-background text-sm font-medium hover:bg-accent">
          {activeCategory}
          <ChevronDown className="h-4 w-4 opacity-50" />
        </button>
      </DropdownMenu.Trigger>

      <DropdownMenu.Content
        align="end"
        sideOffset={4}
        className="z-50 min-w-[8rem] rounded-md border bg-popover p-1 shadow-md"
      >
        {CATEGORIES.map((category) => (
          <DropdownMenu.Item
            key={category}
            onSelect={() => onChange(category)}
            className="flex items-center px-2 py-1.5 text-sm rounded-sm focus:bg-accent"
          >
            <span className="flex-1">{category}</span>
            {activeCategory === category && (
              <Check className="h-4 w-4 text-primary" />
            )}
          </DropdownMenu.Item>
        ))}
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
};

export default CategoryDropdown;
