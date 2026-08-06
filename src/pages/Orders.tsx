import { useNavigate } from "react-router-dom";
import { Clock, RotateCcw, MapPin } from "lucide-react";
import { type PastOrder } from "../data/orders";
import { getItem } from "../data/menu";
import { formatPrice } from "../lib/format";
import { useApp } from "../context/AppContext";
import { useCart } from "../context/CartContext";
import { useOrders } from "../context/OrdersContext";
import { usePageTitle } from "../hooks/usePageTitle";

const statusStyle: Record<PastOrder["status"], string> = {
  active: "bg-primary/10 text-primary-dark",
  completed: "bg-success/10 text-success",
  cancelled: "bg-danger/10 text-danger",
};

export function Orders() {
  const navigate = useNavigate();
  const { t } = useApp();
  usePageTitle(t("your_orders"));
  const { addItem } = useCart();
  const { orders } = useOrders();

  const reorder = (order: PastOrder) => {
    order.items.forEach((line) => {
      if (getItem(line.foodId)) addItem(line.foodId, line.qty, []);
    });
    navigate("/cart");
  };

  return (
    <div>
      <div className="sticky top-0 z-30 glass border-b border-line/60 px-4 pt-[calc(env(safe-area-inset-top)+14px)] pb-3.5">
        <h1 className="font-medium text-[19px] text-ink">{t("your_orders")}</h1>
      </div>

      <div className="px-4 pt-4 flex flex-col gap-3">
        {orders.map((order) => {
          const items = order.items.map((l) => ({ ...l, item: getItem(l.foodId) }));
          const statusLabel = order.status === "active" ? t("active") : order.status === "completed" ? t("completed") : t("cancelled");
          return (
            <div key={order.id} className="bg-card border border-line/70 rounded-[18px] p-4 shadow-soft">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-[14px] text-ink">{order.id}</span>
                  <span className={`text-[10.5px] font-semibold px-2 py-0.5 rounded-full ${statusStyle[order.status]}`}>
                    {statusLabel}
                  </span>
                </div>
                <span className="text-[11.5px] text-muted flex items-center gap-1">
                  <Clock size={11} /> {order.date}
                </span>
              </div>

              <div className="flex -space-x-2 mt-3">
                {items.slice(0, 4).map(
                  ({ item, foodId }) =>
                    item && (
                      <img
                        key={foodId}
                        src={item.image}
                        alt={item.name}
                        className="w-11 h-11 rounded-full object-cover border-2 border-card"
                      />
                    )
                )}
              </div>
              <p className="text-[12.5px] text-muted mt-2 line-clamp-1">
                {items.map(({ item, qty }) => `${qty}x ${item?.name}`).join(", ")}
              </p>

              <div className="border-t border-line my-3" />
              <div className="flex items-center justify-between">
                <span className="font-semibold text-[15px] text-ink">{formatPrice(order.total)}</span>
                <div className="flex gap-2">
                  {(order.status === "active" || order.status === "completed") && (
                    <button
                      onClick={() => navigate(`/order/${order.id}/tracking`)}
                      className="tap flex items-center gap-1.5 bg-bg border border-line text-ink text-[12px] font-medium px-3 py-2 rounded-full"
                    >
                      <MapPin size={13} /> {t("track")}
                    </button>
                  )}
                  <button
                    onClick={() => reorder(order)}
                    className="tap flex items-center gap-1.5 bg-primary/10 text-primary-dark text-[12px] font-medium px-3 py-2 rounded-full"
                  >
                    <RotateCcw size={13} /> {t("reorder")}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="h-8" />
    </div>
  );
}
