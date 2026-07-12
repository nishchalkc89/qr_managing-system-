import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";

export function PageHeader({ title, right, sticky = true }: { title: string; right?: ReactNode; sticky?: boolean }) {
  const navigate = useNavigate();
  return (
    <header
      className={`${sticky ? "sticky top-0" : ""} z-30 glass border-b border-line/60 px-4 py-3.5 flex items-center gap-3 pt-[calc(env(safe-area-inset-top)+14px)]`}
    >
      <button
        onClick={() => navigate(-1)}
        aria-label="Go back"
        className="tap w-9 h-9 rounded-full bg-card border border-line flex items-center justify-center shrink-0"
      >
        <ArrowLeft size={17} />
      </button>
      <h1 className="font-medium text-[16px] text-ink flex-1 truncate">{title}</h1>
      {right}
    </header>
  );
}
