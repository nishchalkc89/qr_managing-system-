import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal, LayoutGrid, List, X } from "lucide-react";
import { menu } from "../data/menu";
import { categories } from "../data/categories";
import { CategoryIcon } from "../components/CategoryIcon";
import { FoodCard } from "../components/FoodCard";
import { MiniCartBar } from "../components/MiniCartBar";
import { BottomSheet } from "../components/BottomSheet";
import { useApp } from "../context/AppContext";
import { usePageTitle } from "../hooks/usePageTitle";

type Sort = "popularity" | "rating" | "price-low" | "price-high" | "latest";

const sortKeys: Record<Sort, string> = {
  popularity: "sort_popularity",
  rating: "sort_rating",
  "price-low": "sort_price_low",
  "price-high": "sort_price_high",
  latest: "sort_latest",
};

export function Menu() {
  const [params, setParams] = useSearchParams();
  const initialCat = params.get("cat") ?? "";
  const initialQuery = params.get("q") ?? "";
  const { viewMode, setViewMode, t } = useApp();
  usePageTitle(t("full_menu"));

  const [query, setQuery] = useState(initialQuery);
  const [activeCat, setActiveCat] = useState(initialCat);
  const [sort, setSort] = useState<Sort>("popularity");
  const [vegOnly, setVegOnly] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);

  const results = useMemo(() => {
    let list = menu.filter((item) => {
      const matchesQuery = query.trim()
        ? item.name.toLowerCase().includes(query.toLowerCase()) ||
          item.description.toLowerCase().includes(query.toLowerCase())
        : true;
      const matchesCat = activeCat ? item.categories.includes(activeCat) : true;
      const matchesVeg = vegOnly ? item.veg : true;
      return matchesQuery && matchesCat && matchesVeg;
    });

    list = [...list].sort((a, b) => {
      if (sort === "rating") return b.rating - a.rating;
      if (sort === "price-low") return a.price - b.price;
      if (sort === "price-high") return b.price - a.price;
      if (sort === "latest") return (b.tags.includes("new") ? 1 : 0) - (a.tags.includes("new") ? 1 : 0);
      return b.ratingCount - a.ratingCount;
    });
    return list;
  }, [query, activeCat, sort, vegOnly]);

  return (
    <div>
      <div className="sticky top-0 z-30 glass border-b border-line/60 px-4 pt-[calc(env(safe-area-inset-top)+14px)] pb-3">
        <h1 className="font-medium text-[19px] text-ink mb-3">{t("full_menu")}</h1>
        <div className="flex items-center gap-2">
          <div className="flex-1 flex items-center gap-2 bg-card border border-line rounded-2xl px-3.5 py-2.5">
            <Search size={16} className="text-muted shrink-0" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("search_placeholder")}
              className="flex-1 min-w-0 text-[13.5px] outline-none bg-transparent placeholder:text-muted"
            />
            {query && (
              <button onClick={() => setQuery("")} aria-label="Clear search">
                <X size={14} className="text-muted" />
              </button>
            )}
          </div>
          <button
            onClick={() => setFilterOpen(true)}
            aria-label="Filter and sort"
            className="tap w-[42px] h-[42px] rounded-2xl bg-card border border-line flex items-center justify-center shrink-0"
          >
            <SlidersHorizontal size={16} />
          </button>
          <button
            onClick={() => setViewMode(viewMode === "grid" ? "list" : "grid")}
            aria-label="Toggle layout"
            className="tap w-[42px] h-[42px] rounded-2xl bg-card border border-line flex items-center justify-center shrink-0"
          >
            {viewMode === "grid" ? <List size={16} /> : <LayoutGrid size={16} />}
          </button>
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar mt-3 -mx-4 px-4">
          <button
            onClick={() => setActiveCat("")}
            className={`tap shrink-0 flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[12.5px] font-medium border ${
              activeCat === "" ? "bg-primary text-white border-primary" : "bg-card text-ink border-line"
            }`}
          >
            {t("all")}
          </button>
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCat(cat.value === activeCat ? "" : cat.value)}
              className={`tap shrink-0 flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[12.5px] font-medium border ${
                activeCat === cat.value ? "bg-primary text-white border-primary" : "bg-card text-ink border-line"
              }`}
            >
              <CategoryIcon icon={cat.icon} className="w-3.5 h-3.5" />
              {t(`cat_${cat.value}`)}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 pt-4">
        <p className="text-[12px] text-muted mb-3">{results.length} {t("dishes_found")}</p>
        {results.length === 0 && (
          <div className="text-center py-16">
            <p className="text-[14px] text-muted">{t("no_dishes")}</p>
          </div>
        )}
        <div className={viewMode === "grid" ? "grid grid-cols-2 gap-3 items-start" : "flex flex-col gap-3"}>
          {results.map((item) => (
            <FoodCard key={item.id} item={item} variant={viewMode === "grid" ? "grid" : "list"} />
          ))}
        </div>
      </div>

      <div className="h-6" />
      <MiniCartBar />

      <BottomSheet open={filterOpen} onClose={() => setFilterOpen(false)} title={t("filter_sort")}>
        <div>
          <p className="text-[12.5px] font-medium text-muted uppercase tracking-wide mb-2">{t("sort_by")}</p>
          <div className="flex flex-col gap-1 mb-5">
            {(Object.keys(sortKeys) as Sort[]).map((key) => (
              <button
                key={key}
                onClick={() => setSort(key)}
                className="tap flex items-center justify-between px-3.5 py-3 rounded-xl bg-bg"
              >
                <span className="text-[13.5px] text-ink">{t(sortKeys[key])}</span>
                <span
                  className={`w-4.5 h-4.5 rounded-full border-2 flex items-center justify-center ${
                    sort === key ? "border-primary" : "border-line"
                  }`}
                >
                  {sort === key && <span className="w-2 h-2 rounded-full bg-primary" />}
                </span>
              </button>
            ))}
          </div>
          <div className="flex items-center justify-between px-3.5 py-3 rounded-xl bg-bg mb-2">
            <span className="text-[13.5px] text-ink font-medium">{t("veg_only")}</span>
            <button
              onClick={() => setVegOnly((v) => !v)}
              className={`tap w-11 h-6 rounded-full relative transition-colors ${vegOnly ? "bg-success" : "bg-line"}`}
            >
              <span
                className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-soft transition-transform ${
                  vegOnly ? "translate-x-[22px]" : "translate-x-0.5"
                }`}
              />
            </button>
          </div>
          <button
            onClick={() => {
              setFilterOpen(false);
              setParams({});
            }}
            className="tap w-full bg-primary text-white font-medium text-[14px] rounded-2xl py-3.5 mt-3"
          >
            {t("show_results")} {results.length} {t("results")}
          </button>
        </div>
      </BottomSheet>
    </div>
  );
}
