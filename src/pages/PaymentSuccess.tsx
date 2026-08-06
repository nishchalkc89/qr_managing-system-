import { useLocation, useNavigate } from "react-router-dom";
import { Check, Clock } from "lucide-react";
import { formatPrice } from "../lib/format";
import { useApp } from "../context/AppContext";
import { usePageTitle } from "../hooks/usePageTitle";

type LocationState = {
  orderNumber?: string;
  total?: number;
  itemCount?: number;
};

export function PaymentSuccess() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const { tableNumber, t } = useApp();
  usePageTitle(t("order_placed"));
  const { orderNumber = "TM-58213", total = 0, itemCount = 0 } = (state as LocationState) ?? {};

  return (
    <div className="min-h-dvh flex flex-col items-center justify-center px-6 text-center pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]">
      <div className="relative w-28 h-28 flex items-center justify-center mb-6">
        <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full -rotate-90">
          <circle cx="50" cy="50" r="46" fill="none" stroke="var(--color-success)" strokeOpacity="0.15" strokeWidth="6" />
          <circle
            cx="50"
            cy="50"
            r="46"
            fill="none"
            stroke="var(--color-success)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray="300"
            className="animate-ring"
          />
        </svg>
        <div className="w-16 h-16 rounded-full bg-success flex items-center justify-center animate-pop-check">
          <Check size={30} strokeWidth={3} className="text-white" />
        </div>
      </div>

      <h1 className="font-medium text-[22px] text-ink">{t("order_placed")}</h1>
      <p className="text-[13.5px] text-muted mt-1.5 max-w-[280px] leading-relaxed">
        {t("order_placed_desc")} {tableNumber}.
      </p>

      <div className="w-full max-w-[320px] bg-card border border-line/70 rounded-[18px] shadow-soft p-4 mt-6">
        <div className="flex justify-between items-center">
          <span className="text-[12.5px] text-muted">{t("order_number")}</span>
          <span className="font-semibold text-[14px] text-ink">{orderNumber}</span>
        </div>
        <div className="border-t border-line my-2.5" />
        <div className="flex justify-between items-center">
          <span className="text-[12.5px] text-muted">{t("items")}</span>
          <span className="font-medium text-[13px] text-ink">{itemCount || "—"}</span>
        </div>
        <div className="flex justify-between items-center mt-2">
          <span className="text-[12.5px] text-muted">{t("total_paid")}</span>
          <span className="font-medium text-[13px] text-ink">{total ? formatPrice(total) : "—"}</span>
        </div>
        <div className="flex justify-between items-center mt-2">
          <span className="text-[12.5px] text-muted flex items-center gap-1">
            <Clock size={12} /> {t("est_preparation")}
          </span>
          <span className="font-medium text-[13px] text-ink">20-25 min</span>
        </div>
      </div>

      <div className="w-full max-w-[320px] flex flex-col gap-2.5 mt-7">
        <button
          onClick={() => navigate(`/order/${orderNumber}/tracking`)}
          className="tap w-full bg-primary text-white font-semibold text-[14.5px] rounded-full py-3.5 shadow-lift"
        >
          {t("track_order")}
        </button>
        <button
          onClick={() => navigate(`/table/${tableNumber}`)}
          className="tap w-full bg-card border border-line text-ink font-medium text-[14px] rounded-full py-3.5"
        >
          {t("back_to_home")}
        </button>
      </div>
    </div>
  );
}
