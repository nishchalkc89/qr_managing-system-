import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Minus, Plus, Trash2, Tag, ShoppingBag, Check, X } from "lucide-react";
import { useCart } from "../context/CartContext";
import { getItem } from "../data/menu";
import { formatPrice } from "../lib/format";
import { PageHeader } from "../components/PageHeader";
import { spawnRipple } from "../lib/ripple";
import { useApp } from "../context/AppContext";
import { usePageTitle } from "../hooks/usePageTitle";

const coupons: Record<string, { off: number; type: "percent" | "flat"; label: string }> = {
  MIST10: { off: 10, type: "percent", label: "10% off with MIST10" },
  FLAT50: { off: 50, type: "flat", label: "Rs 50 off with FLAT50" },
};

export function Cart() {
  const { lines, updateQty, removeItem, subtotal, lineTotal } = useCart();
  const navigate = useNavigate();
  const { t } = useApp();
  usePageTitle(t("your_cart"));
  const [code, setCode] = useState("");
  const [applied, setApplied] = useState<string | null>(null);
  const [error, setError] = useState("");

  const applyCoupon = () => {
    const key = code.trim().toUpperCase();
    if (!key) return;
    if (coupons[key]) {
      setApplied(key);
      setError("");
    } else {
      setError(t("invalid_code"));
      setApplied(null);
    }
  };

  const coupon = applied ? coupons[applied] : null;
  const discount = coupon ? (coupon.type === "percent" ? Math.round((subtotal * coupon.off) / 100) : coupon.off) : 0;
  const serviceCharge = Math.round(subtotal * 0.1);
  const gst = Math.round(subtotal * 0.13);
  const grandTotal = subtotal + serviceCharge + gst - discount;

  if (lines.length === 0) {
    return (
      <div>
        <PageHeader title={t("your_cart")} />
        <div className="flex flex-col items-center justify-center text-center px-8 py-24">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-4">
            <ShoppingBag size={30} className="text-primary-dark" />
          </div>
          <h2 className="font-medium text-[17px] text-ink">{t("empty_cart_title")}</h2>
          <p className="text-[13px] text-muted mt-1.5 leading-relaxed">{t("empty_cart_desc")}</p>
          <button
            onClick={() => navigate("/menu")}
            className="tap mt-6 bg-primary text-white font-semibold text-[14px] rounded-full px-6 py-3 shadow-lift"
          >
            {t("browse_menu")}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-40">
      <PageHeader title={t("your_cart")} />

      <div className="px-4 pt-4 flex flex-col gap-3">
        {lines.map((line) => {
          const item = getItem(line.foodId);
          if (!item) return null;
          return (
            <div key={line.cartId} className="flex gap-3 bg-card border border-line/70 rounded-[18px] p-3 shadow-soft">
              <img src={item.image} alt={item.name} className="w-20 h-20 rounded-2xl object-cover shrink-0" />
              <div className="flex-1 min-w-0 flex flex-col justify-between">
                <div className="flex items-start justify-between gap-2">
                  <p className="font-medium text-[13.5px] text-ink leading-tight line-clamp-2">{item.name}</p>
                  <button onClick={() => removeItem(line.cartId)} aria-label="Remove item" className="tap shrink-0 text-danger">
                    <Trash2 size={16} />
                  </button>
                </div>
                {line.customizations.length > 0 && (
                  <p className="text-[11px] text-muted mt-0.5 truncate">
                    {line.customizations.map((c) => (c.price > 0 ? `${c.label} (+${formatPrice(c.price)})` : c.label)).join(", ")}
                  </p>
                )}
                <div className="flex items-center justify-between mt-1.5">
                  <span className="font-semibold text-[14px] text-ink">{formatPrice(lineTotal(line))}</span>
                  <div className="flex items-center bg-bg border border-line rounded-full">
                    <button
                      onClick={() => updateQty(line.cartId, line.qty - 1)}
                      aria-label="Decrease quantity"
                      className="tap w-7 h-7 flex items-center justify-center"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="w-5 text-center text-[12.5px] font-semibold">{line.qty}</span>
                    <button
                      onClick={() => updateQty(line.cartId, line.qty + 1)}
                      aria-label="Increase quantity"
                      className="tap w-7 h-7 flex items-center justify-center"
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="px-4 mt-5">
        <div className="bg-card border border-line/70 rounded-[18px] p-4 shadow-soft">
          <p className="text-[13px] font-medium text-ink mb-2.5 flex items-center gap-1.5">
            <Tag size={14} className="text-primary-dark" /> {t("have_coupon")}
          </p>
          {applied ? (
            <div className="flex items-center justify-between bg-success/10 rounded-xl px-3.5 py-2.5">
              <span className="flex items-center gap-1.5 text-[12.5px] font-medium text-success">
                <Check size={14} /> {coupons[applied].label}
              </span>
              <button
                onClick={() => {
                  setApplied(null);
                  setCode("");
                }}
                aria-label="Remove coupon"
              >
                <X size={14} className="text-success" />
              </button>
            </div>
          ) : (
            <div className="flex gap-2">
              <input
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Enter code, e.g. MIST10"
                className="flex-1 min-w-0 bg-bg border border-line rounded-xl px-3.5 py-2.5 text-[13px] outline-none uppercase placeholder:normal-case placeholder:text-muted focus:border-primary"
              />
              <button onClick={applyCoupon} className="tap bg-onyx text-white text-[13px] font-medium rounded-xl px-4">
                {t("apply")}
              </button>
            </div>
          )}
          {error && <p className="text-[11.5px] text-danger mt-1.5">{error}</p>}
        </div>
      </div>

      <div className="px-4 mt-4">
        <div className="bg-card border border-line/70 rounded-[18px] p-4 shadow-soft">
          <p className="text-[13px] font-medium text-ink mb-3">{t("bill_details")}</p>
          <div className="flex flex-col gap-2 text-[13px]">
            <div className="flex justify-between text-muted">
              <span>{t("subtotal")}</span>
              <span className="text-ink font-medium">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between text-muted">
              <span>{t("service_charge")} (10%)</span>
              <span className="text-ink font-medium">{formatPrice(serviceCharge)}</span>
            </div>
            <div className="flex justify-between text-muted">
              <span>{t("gst")} (13%)</span>
              <span className="text-ink font-medium">{formatPrice(gst)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-success">
                <span>{t("coupon_discount")}</span>
                <span className="font-medium">-{formatPrice(discount)}</span>
              </div>
            )}
            <div className="border-t border-line my-1" />
            <div className="flex justify-between items-center">
              <span className="font-medium text-[14.5px] text-ink">{t("grand_total")}</span>
              <span className="font-semibold text-[17px] text-ink">{formatPrice(grandTotal)}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="fixed bottom-[76px] inset-x-0 z-40 glass border-t border-line/70 px-4 py-2.5">
        <div className="mx-auto max-w-[520px] flex items-center justify-between gap-3">
          <div className="leading-tight shrink-0">
            <p className="text-[10.5px] text-muted">{t("grand_total")}</p>
            <p className="font-semibold text-[15px] text-ink">{formatPrice(grandTotal)}</p>
          </div>
          <button
            onClick={() => navigate("/checkout")}
            onMouseDown={spawnRipple}
            className="ripple tap bg-primary text-white font-medium text-[13.5px] rounded-full px-6 py-2.5 shadow-lift shrink-0"
          >
            {t("proceed_checkout")}
          </button>
        </div>
      </div>
    </div>
  );
}
