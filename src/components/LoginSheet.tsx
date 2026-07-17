import { useState } from "react";
import { Loader2, Phone, ShieldCheck, User } from "lucide-react";
import { BottomSheet } from "./BottomSheet";
import { useApp } from "../context/AppContext";

type Step = "phone" | "otp" | "name";

export function LoginSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t, login, lookupCustomerName } = useApp();
  const [step, setStep] = useState<Step>("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [name, setName] = useState("");
  const [sending, setSending] = useState(false);

  const reset = () => {
    setStep("phone");
    setPhone("");
    setOtp("");
    setName("");
    setSending(false);
  };

  const close = () => {
    reset();
    onClose();
  };

  const sendCode = () => {
    if (phone.trim().length < 7 || sending) return;
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setStep("otp");
    }, 700);
  };

  const verifyCode = () => {
    if (otp.trim().length < 4) return;
    const knownName = lookupCustomerName(phone.trim());
    if (knownName) {
      login(phone.trim(), knownName);
      close();
    } else {
      setStep("name");
    }
  };

  const finish = () => {
    if (!name.trim()) return;
    login(phone.trim(), name.trim());
    close();
  };

  return (
    <BottomSheet open={open} onClose={close} title={t("login_title")}>
      {step === "phone" && (
        <div className="flex flex-col gap-3">
          <p className="text-[12.5px] text-muted leading-relaxed">{t("login_phone_desc")}</p>
          <div className="flex items-center gap-2.5 bg-bg border border-line rounded-xl px-3.5 py-3">
            <Phone size={16} className="text-primary-dark shrink-0" />
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              type="tel"
              inputMode="tel"
              autoFocus
              placeholder={t("phone_number")}
              className="flex-1 min-w-0 bg-transparent text-[13.5px] outline-none placeholder:text-muted"
            />
          </div>
          <button
            onClick={sendCode}
            disabled={phone.trim().length < 7 || sending}
            className="tap flex items-center justify-center gap-2 bg-primary text-white font-medium text-[13.5px] rounded-xl py-3 disabled:opacity-50"
          >
            {sending ? <Loader2 size={16} className="animate-spin" /> : null}
            {sending ? t("sending_code") : t("send_code")}
          </button>
        </div>
      )}

      {step === "otp" && (
        <div className="flex flex-col gap-3">
          <p className="text-[12.5px] text-muted leading-relaxed">
            {t("otp_sent_to")} <span className="font-medium text-ink">{phone}</span>
          </p>
          <div className="flex items-center gap-2.5 bg-bg border border-line rounded-xl px-3.5 py-3">
            <ShieldCheck size={16} className="text-primary-dark shrink-0" />
            <input
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 4))}
              type="text"
              inputMode="numeric"
              autoFocus
              maxLength={4}
              placeholder={t("enter_otp")}
              className="flex-1 min-w-0 bg-transparent text-[13.5px] tracking-[0.3em] outline-none placeholder:text-muted placeholder:tracking-normal"
            />
          </div>
          <p className="text-[11px] text-muted/80">{t("otp_demo_hint")}</p>
          <button
            onClick={verifyCode}
            disabled={otp.trim().length < 4}
            className="tap flex items-center justify-center gap-2 bg-primary text-white font-medium text-[13.5px] rounded-xl py-3 disabled:opacity-50"
          >
            {t("verify_continue")}
          </button>
          <button onClick={() => setStep("phone")} className="tap text-[12.5px] text-muted font-medium">
            {t("change_number")}
          </button>
        </div>
      )}

      {step === "name" && (
        <div className="flex flex-col gap-3">
          <p className="text-[12.5px] text-muted leading-relaxed">{t("login_name_desc")}</p>
          <div className="flex items-center gap-2.5 bg-bg border border-line rounded-xl px-3.5 py-3">
            <User size={16} className="text-primary-dark shrink-0" />
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoFocus
              placeholder={t("full_name")}
              className="flex-1 min-w-0 bg-transparent text-[13.5px] outline-none placeholder:text-muted"
            />
          </div>
          <button
            onClick={finish}
            disabled={!name.trim()}
            className="tap flex items-center justify-center gap-2 bg-primary text-white font-medium text-[13.5px] rounded-xl py-3 disabled:opacity-50"
          >
            {t("finish")}
          </button>
        </div>
      )}
    </BottomSheet>
  );
}
