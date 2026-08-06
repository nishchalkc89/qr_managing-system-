import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ScanQrCode, Check } from "lucide-react";
import { useApp } from "../context/AppContext";
import { usePageTitle } from "../hooks/usePageTitle";

export function Scan() {
  const navigate = useNavigate();
  const { t } = useApp();
  usePageTitle(t("scan_title"));
  const [scanned, setScanned] = useState(false);

  const handleScan = () => {
    if (scanned) return;
    setScanned(true);
    setTimeout(() => navigate("/table/12"), 950);
  };

  return (
    <div className="relative min-h-dvh overflow-hidden flex flex-col items-center justify-center px-8 text-center pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="animate-mist-a absolute -top-16 -left-10 w-64 h-64 rounded-full bg-primary/15 blur-3xl" />
        <div className="animate-mist-b absolute top-1/3 -right-16 w-72 h-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="animate-mist-c absolute bottom-0 left-1/4 w-56 h-56 rounded-full bg-onyx/[0.06] blur-3xl" />
      </div>

      <span className="animate-logo-breathe relative w-16 h-16 rounded-full bg-onyx flex items-center justify-center mb-5">
        <span className="text-primary font-voice text-[26px]">M</span>
      </span>
      <h1 className="relative font-voice italic text-ink text-[26px] leading-tight">{t("scan_title")}</h1>
      <p className="relative text-muted text-[13px] mt-1 tracking-wide">{t("scan_tagline")}</p>

      <div className="relative w-full max-w-[260px] aspect-square bg-card border border-line rounded-[28px] shadow-soft flex items-center justify-center mt-8 overflow-hidden">
        {!scanned ? (
          <>
            <ScanQrCode size={72} strokeWidth={1.2} className="text-primary-dark/60" />
            <span className="absolute left-6 top-6 w-6 h-6 border-t-2 border-l-2 border-primary rounded-tl-lg animate-corner-pulse" />
            <span className="absolute right-6 top-6 w-6 h-6 border-t-2 border-r-2 border-primary rounded-tr-lg animate-corner-pulse" />
            <span className="absolute left-6 bottom-6 w-6 h-6 border-b-2 border-l-2 border-primary rounded-bl-lg animate-corner-pulse" />
            <span className="absolute right-6 bottom-6 w-6 h-6 border-b-2 border-r-2 border-primary rounded-br-lg animate-corner-pulse" />
            <span className="animate-scan-line absolute left-3 right-3 h-[2px] rounded-full bg-primary shadow-[0_0_12px_2px_rgba(245,158,11,0.6)]" />
          </>
        ) : (
          <div className="w-16 h-16 rounded-full bg-success flex items-center justify-center animate-pop-check">
            <Check size={30} strokeWidth={3} className="text-white" />
          </div>
        )}
      </div>

      <p className="relative text-[13.5px] text-muted leading-relaxed mt-6 max-w-[280px]">{t("scan_instruction")}</p>

      <button
        onClick={handleScan}
        disabled={scanned}
        className="tap relative w-full max-w-[280px] bg-primary text-white font-semibold text-[14.5px] rounded-full py-3.5 shadow-lift mt-7 disabled:opacity-80"
      >
        {scanned ? t("scan_success") : t("scan_simulate")}
      </button>

      <p className="relative text-[11.5px] text-muted/80 mt-5 max-w-[260px] leading-relaxed">{t("scan_hint")}</p>
    </div>
  );
}
