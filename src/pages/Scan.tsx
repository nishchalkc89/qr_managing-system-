import { useNavigate } from "react-router-dom";
import { ScanQrCode } from "lucide-react";
import { useApp } from "../context/AppContext";

export function Scan() {
  const navigate = useNavigate();
  const { t } = useApp();

  return (
    <div className="min-h-dvh flex flex-col items-center justify-center px-8 text-center pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]">
      <span className="w-16 h-16 rounded-full bg-onyx flex items-center justify-center mb-5">
        <span className="text-primary font-voice text-[26px]">M</span>
      </span>
      <h1 className="font-voice italic text-ink text-[26px] leading-tight">{t("scan_title")}</h1>
      <p className="text-muted text-[13px] mt-1 tracking-wide">{t("scan_tagline")}</p>

      <div className="w-full max-w-[260px] aspect-square bg-card border border-line rounded-[28px] shadow-soft flex items-center justify-center mt-8">
        <ScanQrCode size={72} strokeWidth={1.2} className="text-primary-dark" />
      </div>

      <p className="text-[13.5px] text-muted leading-relaxed mt-6 max-w-[280px]">{t("scan_instruction")}</p>

      <button
        onClick={() => navigate("/table/12")}
        className="tap w-full max-w-[280px] bg-primary text-white font-semibold text-[14.5px] rounded-full py-3.5 shadow-lift mt-7"
      >
        {t("scan_simulate")}
      </button>

      <p className="text-[11.5px] text-muted/80 mt-5 max-w-[260px] leading-relaxed">{t("scan_hint")}</p>
    </div>
  );
}
