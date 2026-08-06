import { useEffect } from "react";

export function usePageTitle(title: string) {
  useEffect(() => {
    const previous = document.title;
    document.title = title ? `${title} · The Mist` : "The Mist";
    return () => {
      document.title = previous;
    };
  }, [title]);
}
