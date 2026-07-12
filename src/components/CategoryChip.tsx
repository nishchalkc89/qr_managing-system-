import { CategoryIcon } from "./CategoryIcon";
import type { Category } from "../data/categories";
import { useApp } from "../context/AppContext";

export function CategoryChip({
  category,
  active,
  onClick,
}: {
  category: Category;
  active: boolean;
  onClick: () => void;
}) {
  const { t } = useApp();
  return (
    <button
      onClick={onClick}
      className={`tap flex flex-col items-center gap-1.5 shrink-0 w-[64px] ${active ? "text-primary-dark" : "text-ink"}`}
    >
      <span
        className={`w-14 h-14 rounded-2xl flex items-center justify-center border ${
          active ? "bg-primary/12 border-primary/40" : "bg-card border-line"
        }`}
      >
        <CategoryIcon icon={category.icon} className="w-6 h-6" />
      </span>
      <span className="text-[11px] font-medium leading-tight text-center line-clamp-1">{t(`cat_${category.value}`)}</span>
    </button>
  );
}
