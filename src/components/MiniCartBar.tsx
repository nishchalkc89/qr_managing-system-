import { Link } from "react-router-dom";
import { ShoppingCart, ChevronRight } from "lucide-react";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../lib/format";
import { useApp } from "../context/AppContext";

export function MiniCartBar() {
  const { totalItems, subtotal } = useCart();
  const { t } = useApp();
  if (totalItems === 0) return null;

  return (
    <div className="fixed left-0 right-0 bottom-[76px] z-30 flex justify-center px-4 pointer-events-none">
      <Link
        to="/cart"
        className="tap pointer-events-auto w-full max-w-[488px] bg-onyx text-white rounded-2xl shadow-lift px-4 py-3 flex items-center justify-between animate-fade-up"
      >
        <div className="flex items-center gap-3">
          <span className="relative w-8 h-8 rounded-full bg-white/15 flex items-center justify-center">
            <ShoppingCart size={15} />
            <span className="absolute -top-1.5 -right-1.5 min-w-[16px] h-[16px] px-1 rounded-full bg-primary text-[10px] font-semibold flex items-center justify-center">
              {totalItems}
            </span>
          </span>
          <div className="text-left leading-tight">
            <p className="text-[13px] font-medium">{t("view_cart")}</p>
            <p className="text-[11px] text-white/70">
              {totalItems} {t(totalItems > 1 ? "item_plural" : "item_singular")} · {formatPrice(subtotal)}
            </p>
          </div>
        </div>
        <ChevronRight size={18} />
      </Link>
    </div>
  );
}
