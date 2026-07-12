import { Link } from "react-router-dom";
import { Star, Clock, Heart, Plus } from "lucide-react";
import type { FoodItem } from "../data/menu";
import { formatPrice } from "../lib/format";
import { useApp } from "../context/AppContext";
import { useCart } from "../context/CartContext";

const tagKey: Record<string, string> = {
  popular: "tag_popular",
  bestseller: "tag_bestseller",
  chef: "tag_chef",
  new: "tag_new",
  combo: "tag_combo",
};

function VegBadge({ veg }: { veg: boolean }) {
  return (
    <span
      className={`inline-flex items-center justify-center w-4 h-4 rounded-[3px] border-[1.5px] shrink-0 ${
        veg ? "border-success" : "border-danger"
      }`}
      aria-label={veg ? "Vegetarian" : "Non-vegetarian"}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${veg ? "bg-success" : "bg-danger"}`} />
    </span>
  );
}

export function FoodCard({ item, variant = "large" }: { item: FoodItem; variant?: "large" | "grid" | "list" }) {
  const { favourites, toggleFavourite, t } = useApp();
  const { addItem } = useCart();
  const isFav = favourites.includes(item.id);
  const discount = item.mrp ? Math.round(((item.mrp - item.price) / item.mrp) * 100) : 0;
  const primaryTag = item.tags[0];

  if (variant === "list") {
    return (
      <div className="flex gap-3 bg-card rounded-[18px] border border-line/70 p-2.5 shadow-soft">
        <Link to={`/food/${item.id}`} className="relative w-24 h-24 rounded-[14px] overflow-hidden shrink-0 tap">
          <img src={item.image} alt={item.name} className="w-full h-full object-cover" loading="lazy" />
          {discount > 0 && (
            <span className="absolute top-1 left-1 bg-danger text-white text-[9px] font-semibold px-1.5 py-0.5 rounded-full">
              {discount}% {t("off")}
            </span>
          )}
        </Link>
        <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
          <div>
            <div className="flex items-center gap-1.5">
              <VegBadge veg={item.veg} />
              <Link to={`/food/${item.id}`} className="font-medium text-[14px] text-ink truncate">
                {item.name}
              </Link>
            </div>
            <div className="flex items-center gap-2 mt-1 text-[11px] text-muted">
              <span className="flex items-center gap-0.5 text-ink font-medium">
                <Star size={11} className="fill-primary text-primary" /> {item.rating}
              </span>
              <span className="flex items-center gap-0.5">
                <Clock size={11} /> {item.prepTime}
              </span>
            </div>
          </div>
          <div className="flex items-center justify-between mt-1.5">
            <span className="font-semibold text-[14px] text-ink">{formatPrice(item.price)}</span>
            <button
              onClick={() => addItem(item.id, 1, [])}
              className="tap flex items-center gap-1 bg-primary/10 text-primary-dark font-semibold text-[11px] px-2.5 py-1.5 rounded-full"
            >
              <Plus size={12} strokeWidth={2.5} /> {t("add")}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "grid") {
    return (
      <div className="bg-card rounded-[18px] border border-line/70 shadow-soft overflow-hidden flex flex-col">
        <Link to={`/food/${item.id}`} className="relative aspect-[4/3] block tap">
          <img src={item.image} alt={item.name} className="w-full h-full object-cover" loading="lazy" />
          <button
            onClick={(e) => {
              e.preventDefault();
              toggleFavourite(item.id);
            }}
            aria-label="Toggle favourite"
            className="absolute top-2 right-2 w-7 h-7 rounded-full glass flex items-center justify-center tap"
          >
            <Heart size={14} className={isFav ? "fill-danger text-danger" : "text-ink"} />
          </button>
          {discount > 0 && (
            <span className="absolute top-2 left-2 bg-danger text-white text-[9px] font-semibold px-1.5 py-0.5 rounded-full">
              {discount}% {t("off")}
            </span>
          )}
          {primaryTag && (
            <span className="absolute bottom-2 left-2 bg-onyx/80 text-white text-[9px] font-semibold px-1.5 py-0.5 rounded-full">
              {t(tagKey[primaryTag])}
            </span>
          )}
        </Link>
        <div className="p-2.5 flex flex-col gap-1">
          <div className="flex items-center gap-1.5">
            <VegBadge veg={item.veg} />
            <Link to={`/food/${item.id}`} className="font-medium text-[13px] text-ink leading-tight line-clamp-1">
              {item.name}
            </Link>
          </div>
          <div className="flex items-center gap-2 text-[10.5px] text-muted">
            <span className="flex items-center gap-0.5 text-ink font-medium">
              <Star size={10} className="fill-primary text-primary" /> {item.rating}
            </span>
            <span className="flex items-center gap-0.5">
              <Clock size={10} /> {item.prepTime.match(/\d+/)?.[0]} {t("min")}
            </span>
          </div>
          <p className="text-[11px] text-muted line-clamp-1 leading-snug">{item.description}</p>
          <div className="flex items-center justify-between mt-1">
            <span className="font-semibold text-[13px] text-ink">{formatPrice(item.price)}</span>
            <button
              onClick={() => addItem(item.id, 1, [])}
              aria-label="Add to cart"
              className="tap w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center shadow-lift"
            >
              <Plus size={15} strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-w-[260px] max-w-[260px] bg-card rounded-[18px] border border-line/70 shadow-card overflow-hidden flex flex-col">
      <Link to={`/food/${item.id}`} className="relative h-40 block tap">
        <img src={item.image} alt={item.name} className="w-full h-full object-cover" loading="lazy" />
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleFavourite(item.id);
          }}
          aria-label="Toggle favourite"
          className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full glass flex items-center justify-center tap"
        >
          <Heart size={16} className={isFav ? "fill-danger text-danger" : "text-ink"} />
        </button>
        {discount > 0 && (
          <span className="absolute top-2.5 left-2.5 bg-danger text-white text-[10px] font-semibold px-2 py-0.5 rounded-full">
            {discount}% {t("off")}
          </span>
        )}
        {primaryTag && (
          <span className="absolute bottom-2.5 left-2.5 bg-onyx/80 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full">
            {t(tagKey[primaryTag])}
          </span>
        )}
      </Link>
      <div className="p-3 flex flex-col gap-1.5 flex-1">
        <div className="flex items-center gap-1.5">
          <VegBadge veg={item.veg} />
          <Link to={`/food/${item.id}`} className="font-medium text-[14.5px] text-ink leading-tight line-clamp-1">
            {item.name}
          </Link>
        </div>
        <div className="flex items-center gap-2.5 text-[11.5px] text-muted">
          <span className="flex items-center gap-0.5 text-ink font-medium">
            <Star size={12} className="fill-primary text-primary" /> {item.rating}
            <span className="text-muted font-normal">({item.ratingCount})</span>
          </span>
          <span className="flex items-center gap-0.5">
            <Clock size={12} /> {item.prepTime}
          </span>
        </div>
        <p className="text-[12px] text-muted line-clamp-2 leading-snug min-h-[2.6em]">{item.description}</p>
        <div className="flex items-center justify-between mt-1">
          <div className="flex items-baseline gap-1.5">
            <span className="font-semibold text-[15px] text-ink">{formatPrice(item.price)}</span>
            {item.mrp && <span className="text-[11.5px] text-muted line-through">{formatPrice(item.mrp)}</span>}
          </div>
          <button
            onClick={() => addItem(item.id, 1, [])}
            className="tap flex items-center gap-1 bg-primary text-white font-semibold text-[12px] px-3.5 py-2 rounded-full shadow-lift"
          >
            <Plus size={13} strokeWidth={2.5} /> {t("add")}
          </button>
        </div>
      </div>
    </div>
  );
}
