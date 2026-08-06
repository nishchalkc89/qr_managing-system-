import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Banknote, CreditCard, Wallet, Landmark, QrCode, Loader2, Utensils, ShoppingBag, LogIn } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { spawnRipple } from "../lib/ripple";
import { useApp } from "../context/AppContext";
import { useCart } from "../context/CartContext";
import { useOrders } from "../context/OrdersContext";
import { formatPrice } from "../lib/format";
import { usePageTitle } from "../hooks/usePageTitle";

const paymentMethods = [
  { key: "cash", label: "Cash", icon: Banknote },
  { key: "card", label: "Card", icon: CreditCard },
  { key: "esewa", label: "eSewa", icon: Wallet },
  { key: "khalti", label: "Khalti", icon: Wallet },
  { key: "imepay", label: "IME Pay", icon: Landmark },
  { key: "connectips", label: "ConnectIPS", icon: Landmark },
  { key: "fonepay", label: "FonePay", icon: QrCode },
];

export function Checkout() {
  const navigate = useNavigate();
  const { tableNumber, t, customer } = useApp();
  usePageTitle(t("checkout_title"));
  const { lines, subtotal, totalItems, clear } = useCart();
  const { addOrder } = useOrders();
  const [dining, setDining] = useState<"dine-in" | "takeaway">("dine-in");
  const [payment, setPayment] = useState("esewa");
  const [name, setName] = useState(customer?.name ?? "");
  const [phone, setPhone] = useState(customer?.phone ?? "");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    if (customer) {
      setName(customer.name);
      setPhone(customer.phone);
    }
  }, [customer]);

  const serviceCharge = Math.round(subtotal * 0.1);
  const gst = Math.round(subtotal * 0.13);
  const total = subtotal + serviceCharge + gst;
  const canContinue = name.trim() && phone.trim();

  const handleContinue = () => {
    if (!canContinue || processing) return;
    setProcessing(true);
    const orderNumber = `TM-${Math.floor(10000 + Math.random() * 89999)}`;
    const orderDate = new Date();
    const dateLabel = `${orderDate.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })} · ${orderDate.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true })}`;
    const orderItems = lines.map((l) => ({ foodId: l.foodId, qty: l.qty }));
    setTimeout(() => {
      addOrder({
        id: orderNumber,
        date: dateLabel,
        status: "active",
        items: orderItems,
        total,
        customerName: name.trim(),
        customerPhone: phone.trim(),
      });
      clear();
      navigate("/payment-success", { state: { orderNumber, total, itemCount: totalItems, dining } });
    }, 1400);
  };

  return (
    <div className="pb-32">
      <PageHeader title={t("checkout_title")} />

      <div className="px-4 pt-4">
        <h2 className="font-medium text-[14.5px] text-ink mb-2.5">{t("your_details")}</h2>
        {customer && (
          <div className="flex items-center gap-2 text-[12px] text-primary-dark bg-primary/8 border border-primary/20 rounded-xl px-3.5 py-2.5 mb-2.5">
            <LogIn size={14} /> {t("logged_in_as")} {customer.name} · {customer.phone}
          </div>
        )}
        <div className="flex flex-col gap-2.5">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t("full_name")}
            className="bg-card border border-line rounded-xl px-3.5 py-3 text-[13.5px] outline-none placeholder:text-muted focus:border-primary"
          />
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={t("phone_number")}
            inputMode="tel"
            className="bg-card border border-line rounded-xl px-3.5 py-3 text-[13.5px] outline-none placeholder:text-muted focus:border-primary"
          />
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t("email_optional")}
            inputMode="email"
            className="bg-card border border-line rounded-xl px-3.5 py-3 text-[13.5px] outline-none placeholder:text-muted focus:border-primary"
          />
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={t("special_instructions_order")}
            rows={2}
            className="bg-card border border-line rounded-xl px-3.5 py-3 text-[13px] outline-none resize-none placeholder:text-muted focus:border-primary"
          />
        </div>
      </div>

      <div className="px-4 mt-6">
        <h2 className="font-medium text-[14.5px] text-ink mb-2.5">{t("dining_option")}</h2>
        <div className="grid grid-cols-2 gap-2.5">
          <button
            onClick={() => setDining("dine-in")}
            className={`tap flex items-center gap-2.5 justify-center rounded-2xl border py-3.5 ${
              dining === "dine-in" ? "bg-primary/10 border-primary text-primary-dark" : "bg-card border-line text-ink"
            }`}
          >
            <Utensils size={16} />
            <span className="font-medium text-[13.5px]">{t("dine_in")}</span>
          </button>
          <button
            onClick={() => setDining("takeaway")}
            className={`tap flex items-center gap-2.5 justify-center rounded-2xl border py-3.5 ${
              dining === "takeaway" ? "bg-primary/10 border-primary text-primary-dark" : "bg-card border-line text-ink"
            }`}
          >
            <ShoppingBag size={16} />
            <span className="font-medium text-[13.5px]">{t("takeaway")}</span>
          </button>
        </div>
        {dining === "dine-in" && (
          <div className="mt-2.5 flex items-center justify-between bg-primary/8 border border-primary/25 rounded-xl px-3.5 py-2.5">
            <span className="text-[12.5px] text-ink">{t("table_detected")}</span>
            <span className="font-semibold text-[13.5px] text-primary-dark">{t("table")} {tableNumber}</span>
          </div>
        )}
      </div>

      <div className="px-4 mt-6">
        <h2 className="font-medium text-[14.5px] text-ink mb-2.5">{t("payment_method")}</h2>
        <div className="grid grid-cols-3 gap-2.5">
          {paymentMethods.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setPayment(key)}
              className={`tap flex flex-col items-center gap-1.5 rounded-2xl border py-3 px-1 ${
                payment === key ? "bg-primary/10 border-primary text-primary-dark" : "bg-card border-line text-ink"
              }`}
            >
              <Icon size={18} />
              <span className="text-[10.5px] font-medium leading-tight text-center">{label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="fixed bottom-0 inset-x-0 z-40 glass border-t border-line/70 px-4 py-2.5 pb-[calc(env(safe-area-inset-bottom)+10px)]">
        <div className="mx-auto max-w-[520px] flex items-center justify-between gap-3">
          <div className="leading-tight shrink-0">
            <p className="text-[10.5px] text-muted">{t("total_payable")}</p>
            <p className="font-semibold text-[15px] text-ink">{formatPrice(total)}</p>
          </div>
          <button
            onClick={handleContinue}
            onMouseDown={spawnRipple}
            disabled={!canContinue || processing}
            className="ripple tap shrink-0 flex items-center justify-center gap-2 bg-primary text-white font-medium text-[13.5px] rounded-full px-6 py-2.5 shadow-lift disabled:opacity-50"
          >
            {processing ? (
              <>
                <Loader2 size={16} className="animate-spin" /> {t("processing")}
              </>
            ) : (
              t("continue")
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
