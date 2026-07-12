import { useState } from "react";
import { Check, MapPin, Plus, Trash2, Phone, Mail, MessageCircle, ChevronDown } from "lucide-react";
import { BottomSheet } from "./BottomSheet";
import { useApp } from "../context/AppContext";
import { languageLabels, type Lang } from "../i18n/translations";

const languageOptions: Lang[] = ["en", "ne"];

export function LanguageSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { lang, setLang, t } = useApp();
  return (
    <BottomSheet open={open} onClose={onClose} title={t("choose_language")}>
      <div className="flex flex-col gap-1">
        {languageOptions.map((code) => (
          <button
            key={code}
            onClick={() => {
              setLang(code);
              onClose();
            }}
            className="tap flex items-center justify-between px-3.5 py-3 rounded-xl bg-bg"
          >
            <span className="text-[13.5px] text-ink">{languageLabels[code]}</span>
            {lang === code && <Check size={16} className="text-primary-dark" />}
          </button>
        ))}
      </div>
    </BottomSheet>
  );
}

export function AddressesSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { addresses, addAddress, removeAddress, t } = useApp();
  const [draft, setDraft] = useState("");

  return (
    <BottomSheet open={open} onClose={onClose} title={t("saved_addresses")}>
      <div className="flex flex-col gap-2 mb-4">
        {addresses.length === 0 && <p className="text-[13px] text-muted">{t("no_addresses")}</p>}
        {addresses.map((addr) => (
          <div key={addr} className="flex items-center gap-3 bg-bg rounded-xl px-3.5 py-3">
            <MapPin size={16} className="text-primary-dark shrink-0" />
            <span className="flex-1 text-[13px] text-ink">{addr}</span>
            <button onClick={() => removeAddress(addr)} aria-label="Remove address" className="tap text-danger">
              <Trash2 size={15} />
            </button>
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={t("add_address_placeholder")}
          className="flex-1 min-w-0 bg-bg border border-line rounded-xl px-3.5 py-2.5 text-[13px] outline-none placeholder:text-muted focus:border-primary"
        />
        <button
          onClick={() => {
            if (!draft.trim()) return;
            addAddress(draft.trim());
            setDraft("");
          }}
          className="tap flex items-center gap-1 bg-primary text-white text-[13px] font-medium rounded-xl px-3.5"
        >
          <Plus size={14} /> {t("add")}
        </button>
      </div>
    </BottomSheet>
  );
}

export function HelpSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useApp();
  const [expanded, setExpanded] = useState<number | null>(0);
  const faqs = [
    { q: t("faq_q1"), a: t("faq_a1") },
    { q: t("faq_q2"), a: t("faq_a2") },
    { q: t("faq_q3"), a: t("faq_a3") },
    { q: t("faq_q4"), a: t("faq_a4") },
  ];
  return (
    <BottomSheet open={open} onClose={onClose} title={t("help_centre")}>
      <div className="flex flex-col gap-2">
        {faqs.map((f, i) => (
          <div key={f.q} className="bg-bg rounded-xl overflow-hidden">
            <button
              onClick={() => setExpanded(expanded === i ? null : i)}
              className="tap w-full flex items-center justify-between px-3.5 py-3 text-left"
            >
              <span className="text-[13px] font-medium text-ink pr-3">{f.q}</span>
              <ChevronDown size={15} className={`text-muted shrink-0 transition-transform ${expanded === i ? "rotate-180" : ""}`} />
            </button>
            {expanded === i && <p className="px-3.5 pb-3.5 text-[12.5px] text-muted leading-relaxed">{f.a}</p>}
          </div>
        ))}
      </div>
    </BottomSheet>
  );
}

export function SupportSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useApp();
  return (
    <BottomSheet open={open} onClose={onClose} title={t("contact_support")}>
      <div className="flex flex-col gap-2">
        <a href="tel:+9779800000000" className="tap flex items-center gap-3 bg-bg rounded-xl px-3.5 py-3">
          <span className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
            <Phone size={16} className="text-primary-dark" />
          </span>
          <div>
            <p className="text-[13px] font-medium text-ink">{t("call_support")}</p>
            <p className="text-[11.5px] text-muted">+977 980-0000000</p>
          </div>
        </a>
        <a href="https://wa.me/9779800000000" target="_blank" rel="noreferrer" className="tap flex items-center gap-3 bg-bg rounded-xl px-3.5 py-3">
          <span className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
            <MessageCircle size={16} className="text-primary-dark" />
          </span>
          <div>
            <p className="text-[13px] font-medium text-ink">{t("chat_whatsapp")}</p>
            <p className="text-[11.5px] text-muted">{t("support_reply_time")}</p>
          </div>
        </a>
        <a href="mailto:support@themist.com" className="tap flex items-center gap-3 bg-bg rounded-xl px-3.5 py-3">
          <span className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
            <Mail size={16} className="text-primary-dark" />
          </span>
          <div>
            <p className="text-[13px] font-medium text-ink">{t("email_us")}</p>
            <p className="text-[11.5px] text-muted">support@themist.com</p>
          </div>
        </a>
      </div>
    </BottomSheet>
  );
}

export function AboutSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useApp();
  return (
    <BottomSheet open={open} onClose={onClose} title={t("about_title")}>
      <p className="text-[13px] text-muted leading-relaxed">{t("about_body1")}</p>
      <p className="text-[13px] text-muted leading-relaxed mt-3">{t("about_body2")}</p>
      <p className="text-[12px] text-muted mt-4">{t("version")} 1.0.0</p>
    </BottomSheet>
  );
}

export function PrivacySheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useApp();
  return (
    <BottomSheet open={open} onClose={onClose} title={t("privacy_title")}>
      <div className="flex flex-col gap-3 text-[12.5px] text-muted leading-relaxed">
        <p>{t("privacy_body1")}</p>
        <p>{t("privacy_body2")}</p>
        <p>{t("privacy_body3")}</p>
        <p>{t("privacy_body4")}</p>
      </div>
    </BottomSheet>
  );
}
