import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { translations, type Lang } from "../i18n/translations";

const readStored = (key: string, fallback: string) => {
  try {
    return localStorage.getItem(key) ?? fallback;
  } catch {
    return fallback;
  }
};

type AppState = {
  tableNumber: string;
  setTableNumber: (t: string) => void;
  isOpen: boolean;
  waitTime: string;
  dark: boolean;
  toggleDark: () => void;
  favourites: string[];
  toggleFavourite: (id: string) => void;
  recentlyViewed: string[];
  addRecentlyViewed: (id: string) => void;
  viewMode: "grid" | "list";
  setViewMode: (m: "grid" | "list") => void;
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
  addresses: string[];
  addAddress: (a: string) => void;
  removeAddress: (a: string) => void;
};

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [tableNumber, setTableNumber] = useState("12");
  const [dark, setDark] = useState(() => readStored("mist-dark", "0") === "1");
  const [favourites, setFavourites] = useState<string[]>(["chicken-biryani", "chocolate-lava-cake"]);
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [lang, setLangState] = useState<Lang>(() => (readStored("mist-lang", "en") as Lang));
  const [addresses, setAddresses] = useState<string[]>(["Home · Baneshwor, Kathmandu"]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    try {
      localStorage.setItem("mist-dark", dark ? "1" : "0");
    } catch {
      /* localStorage unavailable */
    }
  }, [dark]);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("mist-lang", l);
    } catch {
      /* localStorage unavailable */
    }
  };

  const t = (key: string) => translations[lang][key] ?? translations.en[key] ?? key;

  const toggleFavourite = (id: string) => {
    setFavourites((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]));
  };

  const addRecentlyViewed = (id: string) => {
    setRecentlyViewed((prev) => [id, ...prev.filter((r) => r !== id)].slice(0, 10));
  };

  const addAddress = (a: string) => setAddresses((prev) => [...prev, a]);
  const removeAddress = (a: string) => setAddresses((prev) => prev.filter((x) => x !== a));

  const value = useMemo(
    () => ({
      tableNumber,
      setTableNumber,
      isOpen: true,
      waitTime: "12-15 min",
      dark,
      toggleDark: () => setDark((d) => !d),
      favourites,
      toggleFavourite,
      recentlyViewed,
      addRecentlyViewed,
      viewMode,
      setViewMode,
      lang,
      setLang,
      t,
      addresses,
      addAddress,
      removeAddress,
    }),
    [tableNumber, dark, favourites, recentlyViewed, viewMode, lang, addresses]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
