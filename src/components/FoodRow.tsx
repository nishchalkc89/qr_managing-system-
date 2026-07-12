import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import type { FoodItem } from "../data/menu";
import { FoodCard } from "./FoodCard";
import { useApp } from "../context/AppContext";

export function FoodRow({ title, items, seeAllCategory }: { title: string; items: FoodItem[]; seeAllCategory?: string }) {
  const { t } = useApp();
  if (items.length === 0) return null;
  return (
    <section className="mt-7">
      <div className="flex items-center justify-between px-4 mb-3">
        <h2 className="font-medium text-[17px] text-ink">{title}</h2>
        {seeAllCategory && (
          <Link to={`/menu?cat=${seeAllCategory}`} className="tap flex items-center gap-0.5 text-[12.5px] font-medium text-primary-dark">
            {t("see_all")} <ChevronRight size={14} />
          </Link>
        )}
      </div>
      <div className="flex gap-3.5 overflow-x-auto no-scrollbar px-4 pb-1 snap-x">
        {items.map((item) => (
          <div key={item.id} className="snap-start">
            <FoodCard item={item} variant="large" />
          </div>
        ))}
      </div>
    </section>
  );
}
