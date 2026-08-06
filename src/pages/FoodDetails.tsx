import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Star, Clock, Flame, Heart, Share2, ArrowLeft, Minus, Plus, ChevronRight } from "lucide-react";
import { getItem, getItems, customizationOptions } from "../data/menu";
import { spawnRipple } from "../lib/ripple";
import { formatPrice } from "../lib/format";
import { useApp } from "../context/AppContext";
import { useCart } from "../context/CartContext";
import { FoodCard } from "../components/FoodCard";
import { PageHeader } from "../components/PageHeader";
import { usePageTitle } from "../hooks/usePageTitle";

function VegBadge({ veg }: { veg: boolean }) {
  return (
    <span className={`inline-flex items-center justify-center w-4.5 h-4.5 rounded-[4px] border-2 shrink-0 ${veg ? "border-success" : "border-danger"}`}>
      <span className={`w-2 h-2 rounded-full ${veg ? "bg-success" : "bg-danger"}`} />
    </span>
  );
}

export function FoodDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const item = getItem(id ?? "");
  const { favourites, toggleFavourite, addRecentlyViewed, t } = useApp();
  const { addItem } = useCart();
  usePageTitle(item ? item.name : t("dish_not_found"));

  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [selected, setSelected] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (item) addRecentlyViewed(item.id);
    setActiveImg(0);
    setQty(1);
    setSelected([]);
    setNote("");
  }, [id]);

  if (!item) {
    return (
      <div>
        <PageHeader title={t("full_menu")} />
        <div className="p-6 text-center text-muted">
          {t("dish_not_found")}{" "}
          <button onClick={() => navigate("/menu")} className="text-primary-dark font-medium">
            {t("browse_menu")}
          </button>
        </div>
      </div>
    );
  }

  const isFav = favourites.includes(item.id);
  const pairings = getItems(item.pairings);

  const toggleOption = (opt: string) =>
    setSelected((prev) => (prev.includes(opt) ? prev.filter((o) => o !== opt) : [...prev, opt]));

  const selectedOptions = customizationOptions.filter((o) => selected.includes(o.label));
  const addonsPerUnit = selectedOptions.reduce((sum, o) => sum + o.price, 0);
  const unitPrice = item.price + addonsPerUnit;
  const spiceLabels = [t("spice_none"), t("spice_mild"), t("spice_medium"), t("spice_hot")];

  const handleAdd = () => {
    addItem(item.id, qty, selectedOptions, note || undefined);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <div className="pb-32">
      <div className="relative h-[320px]">
        <img src={item.gallery[activeImg]} alt={item.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/35 via-transparent to-transparent" />
        <div className="absolute top-0 inset-x-0 flex items-center justify-between px-4 pt-[calc(env(safe-area-inset-top)+14px)]">
          <button onClick={() => navigate(-1)} aria-label="Go back" className="tap glass w-9 h-9 rounded-full flex items-center justify-center">
            <ArrowLeft size={17} className="text-ink" />
          </button>
          <div className="flex gap-2">
            <button aria-label="Share" className="tap glass w-9 h-9 rounded-full flex items-center justify-center">
              <Share2 size={15} className="text-ink" />
            </button>
            <button
              onClick={() => toggleFavourite(item.id)}
              aria-label="Toggle favourite"
              className="tap glass w-9 h-9 rounded-full flex items-center justify-center"
            >
              <Heart size={16} className={isFav ? "fill-danger text-danger" : "text-ink"} />
            </button>
          </div>
        </div>
        {item.gallery.length > 1 && (
          <div className="absolute bottom-3 inset-x-0 flex justify-center gap-1.5">
            {item.gallery.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveImg(i)}
                aria-label={`Image ${i + 1}`}
                className={`h-1.5 rounded-full transition-all ${i === activeImg ? "w-5 bg-white" : "w-1.5 bg-white/50"}`}
              />
            ))}
          </div>
        )}
      </div>

      <div className="px-4 pt-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2">
            <VegBadge veg={item.veg} />
            <h1 className="font-medium text-[20px] text-ink leading-tight">{item.name}</h1>
          </div>
          <span className="font-semibold text-[19px] text-ink shrink-0">{formatPrice(item.price)}</span>
        </div>

        <div className="flex items-center gap-3 mt-2.5 text-[12.5px]">
          <span className="flex items-center gap-1 bg-primary/10 text-primary-dark font-medium px-2 py-1 rounded-full">
            <Star size={12} className="fill-primary text-primary" /> {item.rating} ({item.ratingCount})
          </span>
          <span className="flex items-center gap-1 text-muted">
            <Clock size={13} /> {item.prepTime}
          </span>
          {item.spiceLevel > 0 && (
            <span className="flex items-center gap-1 text-muted">
              <Flame size={13} className="text-danger" /> {spiceLabels[item.spiceLevel]}
            </span>
          )}
        </div>

        <p className="text-[13.5px] text-muted leading-relaxed mt-3.5">{item.description}</p>

        <div className="grid grid-cols-3 gap-2.5 mt-4">
          <div className="bg-card border border-line rounded-2xl p-3 text-center">
            <p className="font-semibold text-[15px] text-ink">{item.calories}</p>
            <p className="text-[10.5px] text-muted mt-0.5">{t("calories")}</p>
          </div>
          <div className="bg-card border border-line rounded-2xl p-3 text-center">
            <p className="font-semibold text-[15px] text-ink">{item.protein}g</p>
            <p className="text-[10.5px] text-muted mt-0.5">{t("protein")}</p>
          </div>
          <div className="bg-card border border-line rounded-2xl p-3 text-center">
            <p className="font-semibold text-[15px] text-ink">{spiceLabels[item.spiceLevel]}</p>
            <p className="text-[10.5px] text-muted mt-0.5">{t("spice_level")}</p>
          </div>
        </div>

        <div className="mt-5">
          <h2 className="font-medium text-[15px] text-ink mb-2">{t("ingredients")}</h2>
          <div className="flex flex-wrap gap-2">
            {item.ingredients.map((ing) => (
              <span key={ing} className="bg-bg border border-line text-[12px] text-ink px-3 py-1.5 rounded-full">
                {ing}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-5">
          <h2 className="font-medium text-[15px] text-ink mb-2">{t("customize_order")}</h2>
          <div className="flex flex-col gap-2">
            {customizationOptions.map((opt) => (
              <button
                key={opt.label}
                onClick={() => toggleOption(opt.label)}
                className="tap flex items-center justify-between bg-card border border-line rounded-xl px-3.5 py-3"
              >
                <span className="flex items-baseline gap-2">
                  <span className="text-[13.5px] text-ink">{opt.label}</span>
                  <span className="text-[11.5px] text-muted">{opt.price > 0 ? `+${formatPrice(opt.price)}` : t("free")}</span>
                </span>
                <span
                  className={`w-5 h-5 rounded-[6px] border-2 flex items-center justify-center shrink-0 ${
                    selected.includes(opt.label) ? "bg-primary border-primary" : "border-line"
                  }`}
                >
                  {selected.includes(opt.label) && <span className="w-2 h-2 rounded-sm bg-white" />}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5">
          <h2 className="font-medium text-[15px] text-ink mb-2">{t("special_instructions")}</h2>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={t("special_instructions_placeholder")}
            rows={3}
            className="w-full bg-card border border-line rounded-xl px-3.5 py-3 text-[13px] outline-none resize-none placeholder:text-muted focus:border-primary"
          />
        </div>

        {item.reviews.length > 0 && (
          <div className="mt-6">
            <div className="flex items-center justify-between mb-2">
              <h2 className="font-medium text-[15px] text-ink">{t("customer_reviews")}</h2>
              <span className="flex items-center gap-1 text-[13px] font-medium text-ink">
                <Star size={13} className="fill-primary text-primary" /> {item.rating}
                <span className="text-muted font-normal">({item.ratingCount})</span>
              </span>
            </div>
            <div className="flex flex-col gap-2.5">
              {item.reviews.map((r) => (
                <div key={r.name} className="bg-card border border-line rounded-2xl p-3.5">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-[13px] text-ink">{r.name}</p>
                    <span className="flex items-center gap-0.5 text-[12px] text-ink font-medium">
                      <Star size={11} className="fill-primary text-primary" /> {r.rating}
                    </span>
                  </div>
                  <p className="text-[12.5px] text-muted mt-1 leading-relaxed">{r.comment}</p>
                  <p className="text-[10.5px] text-muted/70 mt-1.5">{r.daysAgo} {r.daysAgo > 1 ? t("days_ago") : t("day_ago")}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {pairings.length > 0 && (
          <div className="mt-6">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-medium text-[15px] text-ink">{t("goes_well_with")}</h2>
              <ChevronRight size={16} className="text-muted" />
            </div>
            <div className="flex gap-3 overflow-x-auto no-scrollbar">
              {pairings.map((p) => (
                <div key={p.id} className="shrink-0 w-[150px]">
                  <FoodCard item={p} variant="grid" />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="fixed bottom-0 inset-x-0 z-40 glass border-t border-line/70 px-4 py-2.5 pb-[calc(env(safe-area-inset-bottom)+10px)]">
        <div className="mx-auto max-w-[520px] flex items-center gap-3">
          <div className="flex items-center bg-bg border border-line rounded-full">
            <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity" className="tap w-9 h-10 flex items-center justify-center">
              <Minus size={15} />
            </button>
            <span className="w-6 text-center font-semibold text-[14px]">{qty}</span>
            <button onClick={() => setQty((q) => q + 1)} aria-label="Increase quantity" className="tap w-9 h-10 flex items-center justify-center">
              <Plus size={15} />
            </button>
          </div>
          <button
            onClick={handleAdd}
            onMouseDown={spawnRipple}
            className="ripple tap flex-1 bg-primary text-white font-medium text-[13.5px] rounded-full py-3 shadow-lift"
          >
            {added ? t("added_to_cart") : `${t("add_to_cart")} · ${formatPrice(unitPrice * qty)}`}
          </button>
        </div>
      </div>
    </div>
  );
}
