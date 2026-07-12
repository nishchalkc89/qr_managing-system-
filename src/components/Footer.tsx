import { MapPin, Clock, Phone } from "lucide-react";
import { useApp } from "../context/AppContext";

export function Footer() {
  const { t } = useApp();
  return (
    <footer className="mt-10 border-t border-line/70 px-5 pt-7 pb-6">
      <div className="flex items-center gap-2.5">
        <span className="w-9 h-9 rounded-full bg-onyx flex items-center justify-center shrink-0">
          <span className="text-primary font-voice text-[16px]">M</span>
        </span>
        <div className="leading-tight">
          <p className="font-medium text-[15px] text-ink">The Mist</p>
          <p className="text-[11.5px] text-muted">{t("footer_tagline")}</p>
        </div>
      </div>

      <div className="flex flex-col gap-2.5 mt-5 text-[12.5px] text-muted">
        <p className="text-[10.5px] font-medium uppercase tracking-wide text-muted/80">{t("footer_visit")}</p>
        <div className="flex items-center gap-2">
          <MapPin size={14} className="text-primary-dark shrink-0" />
          <span>{t("footer_address")}</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock size={14} className="text-primary-dark shrink-0" />
          <span>
            {t("footer_hours")} &middot; {t("footer_hours_value")}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Phone size={14} className="text-primary-dark shrink-0" />
          <a href="tel:+9779800000000" className="text-ink font-medium">+977 980-0000000</a>
        </div>
      </div>

      <p className="text-center text-[11px] text-muted/80 mt-7">{t("footer_copyright")}</p>
    </footer>
  );
}
