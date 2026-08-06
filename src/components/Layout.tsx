import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { BottomNav } from "./BottomNav";

const immersive = [/^\/$/, /^\/food\//, /^\/checkout/, /^\/payment-success/, /^\/order\/.+\/tracking/];

export function Layout() {
  const { pathname } = useLocation();
  const hideNav = immersive.some((re) => re.test(pathname));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="mx-auto max-w-[520px] min-h-dvh bg-bg flex flex-col relative">
      <div key={pathname} className={`animate-page ${hideNav ? "" : "pb-[76px]"}`}>
        <Outlet />
      </div>
      {!hideNav && <BottomNav />}
    </div>
  );
}
