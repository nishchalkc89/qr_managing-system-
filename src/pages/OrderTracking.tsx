import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Receipt, ThumbsUp, ChefHat, Flame, PackageCheck, Utensils, PartyPopper, Check } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { useApp } from "../context/AppContext";
import { usePageTitle } from "../hooks/usePageTitle";

const stages = [
  { labelKey: "stage_received", descKey: "stage_received_desc", icon: Receipt },
  { labelKey: "stage_accepted", descKey: "stage_accepted_desc", icon: ThumbsUp },
  { labelKey: "stage_preparing", descKey: "stage_preparing_desc", icon: ChefHat },
  { labelKey: "stage_cooking", descKey: "stage_cooking_desc", icon: Flame },
  { labelKey: "stage_ready", descKey: "stage_ready_desc", icon: PackageCheck },
  { labelKey: "stage_served", descKey: "stage_served_desc", icon: Utensils },
  { labelKey: "stage_completed", descKey: "stage_completed_desc", icon: PartyPopper },
];

export function OrderTracking() {
  const { orderId } = useParams();
  const { tableNumber, t } = useApp();
  usePageTitle(t("track_order_title"));
  const navigate = useNavigate();
  const [stage, setStage] = useState(0);

  useEffect(() => {
    setStage(0);
  }, [orderId]);

  useEffect(() => {
    if (stage >= stages.length - 1) return;
    const timer = setTimeout(() => setStage((s) => s + 1), 3800);
    return () => clearTimeout(timer);
  }, [stage]);

  const isDone = stage >= stages.length - 1;

  return (
    <div className="pb-10">
      <PageHeader title={t("track_order_title")} />

      <div className="px-4 pt-5">
        <div className="bg-onyx rounded-[18px] p-4 flex items-center justify-between">
          <div>
            <p className="text-white/60 text-[11.5px]">{t("order_number")}</p>
            <p className="text-white font-semibold text-[15px]">{orderId}</p>
          </div>
          <div className="text-right">
            <p className="text-white/60 text-[11.5px]">{t("table")}</p>
            <p className="text-white font-semibold text-[15px]">{tableNumber}</p>
          </div>
        </div>

        <div className={`mt-3 rounded-2xl px-4 py-3 text-[12.5px] font-medium flex items-center gap-2 ${isDone ? "bg-success/10 text-success" : "bg-primary/10 text-primary-dark"}`}>
          <span className={`w-2 h-2 rounded-full ${isDone ? "bg-success" : "bg-primary animate-pulse"}`} />
          {isDone ? t("order_complete_msg") : `${t("live_status")}: ${t(stages[stage].labelKey)}`}
        </div>

        <div className="mt-7 relative pl-2">
          {stages.map((s, i) => {
            const done = i < stage;
            const current = i === stage;
            const Icon = s.icon;
            return (
              <div key={s.labelKey} className="flex gap-4 relative">
                {i < stages.length - 1 && (
                  <div
                    className={`absolute left-[19px] top-10 w-0.5 h-[calc(100%-16px)] ${done ? "bg-success" : "bg-line"}`}
                  />
                )}
                <div
                  className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center shrink-0 border-2 ${
                    done
                      ? "bg-success border-success text-white"
                      : current
                      ? "bg-primary border-primary text-white animate-pulse"
                      : "bg-card border-line text-muted"
                  }`}
                >
                  {done ? <Check size={17} /> : <Icon size={17} />}
                </div>
                <div className="pb-7">
                  <p className={`font-medium text-[14px] ${done || current ? "text-ink" : "text-muted"}`}>{t(s.labelKey)}</p>
                  <p className="text-[12px] text-muted mt-0.5">{t(s.descKey)}</p>
                </div>
              </div>
            );
          })}
        </div>

        <button
          onClick={() => navigate(`/table/${tableNumber}`)}
          className="tap w-full bg-card border border-line text-ink font-medium text-[14px] rounded-full py-3.5 mt-2"
        >
          {t("back_to_home")}
        </button>
      </div>
    </div>
  );
}
