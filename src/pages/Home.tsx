import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Search, Clock, MapPin, Hand, ChevronRight, RefreshCw } from "lucide-react";
import { useApp } from "../context/AppContext";
import { heroImage, menu } from "../data/menu";
import { homeCategoryStrip } from "../data/categories";
import { CategoryChip } from "../components/CategoryChip";
import { FoodRow } from "../components/FoodRow";
import { MiniCartBar } from "../components/MiniCartBar";
import { AssistanceSheet } from "../components/AssistanceSheet";
import { SkeletonRow } from "../components/SkeletonRow";
import { Footer } from "../components/Footer";
import { usePullToRefresh } from "../hooks/usePullToRefresh";
import { usePageTitle } from "../hooks/usePageTitle";

export function Home() {
  const { tableId } = useParams();
  const { tableNumber, setTableNumber, isOpen, waitTime, t } = useApp();
  usePageTitle(t("nav_home"));
  const navigate = useNavigate();
  const [activeCat, setActiveCat] = useState("recommended");
  const [assistOpen, setAssistOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");

  const submitSearch = () => {
    const q = query.trim();
    navigate(q ? `/menu?q=${encodeURIComponent(q)}` : "/menu");
  };

  useEffect(() => {
    if (tableId) setTableNumber(tableId);
  }, [tableId, setTableNumber]);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 650);
    return () => clearTimeout(timer);
  }, []);

  const refresh = useCallback(() => {
    setLoading(true);
    setTimeout(() => setLoading(false), 700);
  }, []);
  const { pull, refreshing } = usePullToRefresh(refresh);

  const recommended = menu.filter((m) => m.categories.includes("recommended"));
  const todaysSpecial = menu.filter((m) => m.categories.includes("special"));
  const popularToday = menu.filter((m) => m.tags.includes("popular")).slice(0, 6);
  const combos = menu.filter((m) => m.tags.includes("combo"));
  const healthy = menu.filter((m) => m.categories.includes("healthy"));
  const offers = menu.filter((m) => m.categories.includes("offers"));

  return (
    <div>
      {pull > 0 && (
        <div
          style={{ height: pull }}
          className="flex items-center justify-center overflow-hidden transition-[height]"
        >
          <RefreshCw size={18} className={`text-primary-dark ${refreshing ? "animate-pull-spin" : ""}`} />
        </div>
      )}
      <div className="relative h-[340px] overflow-hidden">
        <img
          src={heroImage}
          alt="The Mist signature dishes"
          className="w-full h-full object-cover"
          fetchPriority="high"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/25 to-bg" />

        <div className="absolute top-0 inset-x-0 flex items-center justify-between px-4 pt-[calc(env(safe-area-inset-top)+16px)]">
          <div className="flex items-center gap-2">
            <span className="w-9 h-9 rounded-full bg-onyx flex items-center justify-center">
              <span className="text-primary font-voice text-[17px]">M</span>
            </span>
            <div className="leading-tight">
              <p className="text-white font-medium text-[15px]">The Mist</p>
              <p className={`text-[10.5px] font-medium ${isOpen ? "text-success" : "text-danger"}`}>
                {isOpen ? t("open_now") : t("closed")}
              </p>
            </div>
          </div>
          <button
            onClick={() => setAssistOpen(true)}
            className="tap glass w-9 h-9 rounded-full flex items-center justify-center text-white"
            aria-label="Get assistance"
          >
            <Hand size={17} />
          </button>
        </div>

        <div className="absolute bottom-9 inset-x-0 px-4">
          <h1 className="font-voice italic text-white text-[28px] leading-tight drop-shadow-sm">{t("welcome_title")}</h1>
          <p className="text-white/85 text-[13px] mt-1 tracking-wide">{t("welcome_tagline")}</p>
        </div>
      </div>

      <div className="px-4 -mt-5 relative z-10 flex gap-2.5">
        <div className="flex-1 bg-card rounded-2xl shadow-card border border-line/60 px-3.5 py-2.5 flex items-center gap-2">
          <MapPin size={15} className="text-primary-dark" />
          <div className="leading-tight">
            <p className="text-[9.5px] text-muted font-medium uppercase tracking-wide">{t("your_table")}</p>
            <p className="text-[13.5px] font-semibold text-ink">{t("table")} {tableNumber}</p>
          </div>
        </div>
        <div className="flex-1 bg-card rounded-2xl shadow-card border border-line/60 px-3.5 py-2.5 flex items-center gap-2">
          <Clock size={15} className="text-primary-dark" />
          <div className="leading-tight">
            <p className="text-[9.5px] text-muted font-medium uppercase tracking-wide">{t("wait_time")}</p>
            <p className="text-[13.5px] font-semibold text-ink">{waitTime}</p>
          </div>
        </div>
      </div>

      <div className="px-4 mt-5">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            submitSearch();
          }}
          className="w-full flex items-center gap-2.5 bg-card border border-line rounded-2xl px-4 py-3 shadow-soft"
        >
          <Search size={17} className="text-muted shrink-0" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            type="search"
            enterKeyHint="search"
            placeholder={t("search_placeholder")}
            className="flex-1 min-w-0 text-[13.5px] outline-none bg-transparent placeholder:text-muted"
          />
        </form>
      </div>

      <section className="mt-6">
        <div className="flex items-center justify-between px-4 mb-3">
          <h2 className="font-medium text-[17px] text-ink">{t("categories")}</h2>
          <button onClick={() => navigate("/menu")} className="tap flex items-center gap-0.5 text-[12.5px] font-medium text-primary-dark">
            {t("view_menu")} <ChevronRight size={14} />
          </button>
        </div>
        <div className="flex gap-3 overflow-x-auto no-scrollbar px-4 pb-1">
          {homeCategoryStrip.map((cat) => (
            <CategoryChip
              key={cat.value}
              category={cat}
              active={activeCat === cat.value}
              onClick={() => {
                setActiveCat(cat.value);
                navigate(`/menu?cat=${cat.value}`);
              }}
            />
          ))}
        </div>
      </section>

      {loading ? (
        <>
          <div className="mt-7">
            <SkeletonRow />
          </div>
          <div className="mt-7">
            <SkeletonRow count={2} />
          </div>
        </>
      ) : (
        <>
          <FoodRow title={t("recommended_for_you")} items={recommended} seeAllCategory="recommended" />
          <FoodRow title={t("todays_special")} items={todaysSpecial} seeAllCategory="special" />
          <FoodRow title={t("offers_for_you")} items={offers} seeAllCategory="offers" />
          <FoodRow title={t("popular_today")} items={popularToday} />
          <FoodRow title={t("combo_meals")} items={combos} />
          <FoodRow title={t("healthy_choices")} items={healthy} seeAllCategory="healthy" />
        </>
      )}

      <Footer />
      <MiniCartBar />
      <AssistanceSheet open={assistOpen} onClose={() => setAssistOpen(false)} />
    </div>
  );
}
