import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ChevronRight, ListOrdered, Heart, MapPin, Globe, Moon, Sun, HelpCircle,
  MessageSquare, Info, Shield, LogOut, User, Phone, LogIn,
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { getItems } from "../data/menu";
import { formatPrice } from "../lib/format";
import { languageLabels } from "../i18n/translations";
import { LanguageSheet, AddressesSheet, HelpSheet, SupportSheet, AboutSheet, PrivacySheet } from "../components/ProfileSheets";
import { LoginSheet } from "../components/LoginSheet";
import { usePageTitle } from "../hooks/usePageTitle";

type SheetKey = "language" | "addresses" | "help" | "support" | "about" | "privacy" | "login" | null;

function Row({
  icon: Icon,
  label,
  onClick,
  right,
  danger,
  role,
  ariaChecked,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  label: string;
  onClick?: () => void;
  right?: React.ReactNode;
  danger?: boolean;
  role?: string;
  ariaChecked?: boolean;
}) {
  return (
    <button onClick={onClick} role={role} aria-checked={ariaChecked} className="tap w-full flex items-center gap-3 py-3.5 px-1">
      <span className={`w-9 h-9 rounded-full flex items-center justify-center ${danger ? "bg-danger/10" : "bg-bg"}`}>
        <Icon size={16} className={danger ? "text-danger" : "text-ink"} />
      </span>
      <span className={`flex-1 text-left text-[13.5px] font-medium ${danger ? "text-danger" : "text-ink"}`}>{label}</span>
      {right ?? <ChevronRight size={16} className="text-muted" />}
    </button>
  );
}

export function Profile() {
  const navigate = useNavigate();
  const { dark, toggleDark, favourites, tableNumber, lang, t, customer, logout } = useApp();
  usePageTitle(t("profile_title"));
  const [loggedOutMsg, setLoggedOutMsg] = useState(false);
  const [sheet, setSheet] = useState<SheetKey>(null);

  const favouriteItems = getItems(favourites);

  return (
    <div className="pb-6">
      <div className="sticky top-0 z-30 glass border-b border-line/60 px-4 pt-[calc(env(safe-area-inset-top)+14px)] pb-3.5">
        <h1 className="font-medium text-[19px] text-ink">{t("profile_title")}</h1>
      </div>

      <div className="px-4 pt-5">
        <div className="flex items-center gap-3.5 bg-card border border-line/70 rounded-[18px] p-4 shadow-soft">
          <span className="w-14 h-14 rounded-full bg-primary/12 flex items-center justify-center shrink-0">
            <User size={24} className="text-primary-dark" />
          </span>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-[15px] text-ink truncate">{customer ? customer.name : t("guest_diner")}</p>
            <p className="text-[12px] text-muted mt-0.5">
              {t("table")} {tableNumber} · {customer ? customer.phone : t("not_logged_in")}
            </p>
          </div>
          {!customer && (
            <button
              onClick={() => setSheet("login")}
              className="tap shrink-0 flex items-center gap-1.5 bg-primary/10 text-primary-dark text-[12px] font-medium px-3 py-2 rounded-full"
            >
              <Phone size={13} /> {t("login")}
            </button>
          )}
        </div>

        <div className="mt-5">
          <div className="flex items-center justify-between mb-2.5">
            <h2 className="font-medium text-[14.5px] text-ink">{t("favourite_foods")}</h2>
            {favouriteItems.length > 0 && <span className="text-[12px] text-muted">{favouriteItems.length} {t("saved")}</span>}
          </div>
          {favouriteItems.length > 0 ? (
            <div className="flex gap-3 overflow-x-auto no-scrollbar">
              {favouriteItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => navigate(`/food/${item.id}`)}
                  className="tap shrink-0 w-[110px] text-left"
                >
                  <img src={item.image} alt={item.name} className="w-[110px] h-[80px] rounded-2xl object-cover" />
                  <p className="text-[11.5px] font-medium text-ink mt-1.5 line-clamp-1">{item.name}</p>
                  <p className="text-[11px] text-muted">{formatPrice(item.price)}</p>
                </button>
              ))}
            </div>
          ) : (
            <button
              onClick={() => navigate("/menu")}
              className="tap w-full flex items-center gap-3 bg-card border border-dashed border-line rounded-[18px] px-4 py-3.5 text-left"
            >
              <span className="w-10 h-10 rounded-full bg-danger/10 flex items-center justify-center shrink-0">
                <Heart size={16} className="text-danger" />
              </span>
              <span className="text-[12.5px] text-muted leading-snug">{t("favourite_foods_empty")}</span>
            </button>
          )}
        </div>

        <div className="mt-5 bg-card border border-line/70 rounded-[18px] px-3 shadow-soft divide-y divide-line/60">
          <Row icon={ListOrdered} label={t("order_history")} onClick={() => navigate("/orders")} />
          <Row icon={Heart} label={t("favourite_foods")} onClick={() => navigate("/menu")} />
          <Row icon={MapPin} label={t("saved_addresses")} onClick={() => setSheet("addresses")} />
        </div>

        <div className="mt-4 bg-card border border-line/70 rounded-[18px] px-3 shadow-soft divide-y divide-line/60">
          <Row
            icon={Globe}
            label={t("language")}
            onClick={() => setSheet("language")}
            right={<span className="text-[12.5px] text-muted">{languageLabels[lang]}</span>}
          />
          <Row
            icon={dark ? Moon : Sun}
            label={t("dark_mode")}
            onClick={toggleDark}
            role="switch"
            ariaChecked={dark}
            right={
              <span
                className={`w-11 h-6 rounded-full relative transition-colors ${dark ? "bg-primary" : "bg-line"}`}
              >
                <span
                  className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-soft transition-transform ${
                    dark ? "translate-x-[22px]" : "translate-x-0.5"
                  }`}
                />
              </span>
            }
          />
        </div>

        <div className="mt-4 bg-card border border-line/70 rounded-[18px] px-3 shadow-soft divide-y divide-line/60">
          <Row icon={HelpCircle} label={t("help")} onClick={() => setSheet("help")} />
          <Row icon={MessageSquare} label={t("support")} onClick={() => setSheet("support")} />
          <Row icon={Info} label={t("about")} onClick={() => setSheet("about")} />
          <Row icon={Shield} label={t("privacy")} onClick={() => setSheet("privacy")} />
        </div>

        <div className="mt-4 bg-card border border-line/70 rounded-[18px] px-3 shadow-soft">
          {customer ? (
            <Row
              icon={LogOut}
              label={t("logout")}
              danger
              onClick={() => {
                logout();
                setLoggedOutMsg(true);
              }}
            />
          ) : (
            <Row icon={LogIn} label={t("login_with_phone")} onClick={() => setSheet("login")} />
          )}
        </div>

        {loggedOutMsg && (
          <div className="mt-4 bg-onyx text-white text-[12.5px] font-medium rounded-xl px-3.5 py-3 text-center animate-fade-up">
            {t("logged_out_msg")}
          </div>
        )}

        <p className="text-center text-[11px] text-muted mt-6">The Mist &middot; {t("version")} 1.0.0</p>
      </div>

      <LanguageSheet open={sheet === "language"} onClose={() => setSheet(null)} />
      <AddressesSheet open={sheet === "addresses"} onClose={() => setSheet(null)} />
      <HelpSheet open={sheet === "help"} onClose={() => setSheet(null)} />
      <SupportSheet open={sheet === "support"} onClose={() => setSheet(null)} />
      <AboutSheet open={sheet === "about"} onClose={() => setSheet(null)} />
      <PrivacySheet open={sheet === "privacy"} onClose={() => setSheet(null)} />
      <LoginSheet open={sheet === "login"} onClose={() => setSheet(null)} />
    </div>
  );
}
