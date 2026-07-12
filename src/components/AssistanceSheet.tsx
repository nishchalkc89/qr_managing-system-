import { useState } from "react";
import { BottomSheet } from "./BottomSheet";
import { Hand, GlassWater, Receipt, Utensils, Sparkle, MessageCircle, Check } from "lucide-react";
import { useApp } from "../context/AppContext";

const requests = [
  { key: "call_waiter", icon: Hand },
  { key: "request_water", icon: GlassWater },
  { key: "request_bill", icon: Receipt },
  { key: "need_spoon", icon: Utensils },
  { key: "need_tissue", icon: Sparkle },
  { key: "need_assistance", icon: MessageCircle },
];

export function AssistanceSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useApp();
  const [sent, setSent] = useState<string | null>(null);

  const send = (label: string) => {
    setSent(label);
    setTimeout(() => setSent(null), 1800);
  };

  return (
    <BottomSheet open={open} onClose={onClose} title={t("how_can_we_help")}>
      <div className="grid grid-cols-3 gap-3">
        {requests.map(({ key, icon: Icon }) => (
          <button
            key={key}
            onClick={() => send(t(key))}
            className="tap flex flex-col items-center gap-2 bg-bg border border-line rounded-2xl py-4 px-2"
          >
            <span className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center">
              <Icon size={19} className="text-primary-dark" />
            </span>
            <span className="text-[11.5px] font-medium text-ink text-center leading-tight">{t(key)}</span>
          </button>
        ))}
      </div>
      {sent && (
        <div className="mt-4 flex items-center gap-2 bg-success/10 text-success text-[13px] font-medium rounded-xl px-3.5 py-3 animate-fade-up">
          <Check size={16} /> {sent} {t("sent_to_kitchen")}
        </div>
      )}
    </BottomSheet>
  );
}
