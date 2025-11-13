"use client";

type Props = {
  categories: string[];
  selectedCategory: string;
  onSelect: (category: string) => void;
};

export default function FiltersBar({ categories, selectedCategory, onSelect }: Props) {
  return (
    <div className="mb-4 flex flex-wrap gap-2">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          className={`rounded-md px-3 py-1 text-sm font-medium border ${
            selectedCategory === cat ? "bg-[#3b82f6] pointer-cursor text-white border-[#3b82f6]" : "bg-gray-100 text-gray-800 border-gray-200 hover:bg-gray-200"
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}