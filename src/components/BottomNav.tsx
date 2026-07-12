import { NavLink } from "react-router-dom";
import { Home, UtensilsCrossed, ShoppingCart, ListOrdered, User } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useApp } from "../context/AppContext";

export function BottomNav() {
  const { totalItems } = useCart();
  const { tableNumber, t } = useApp();

  const items = [
    { to: `/table/${tableNumber}`, label: t("nav_home"), icon: Home, end: true },
    { to: "/menu", label: t("nav_menu"), icon: UtensilsCrossed },
    { to: "/cart", label: t("nav_cart"), icon: ShoppingCart, badge: totalItems },
    { to: "/orders", label: t("nav_orders"), icon: ListOrdered },
    { to: "/profile", label: t("nav_profile"), icon: User },
  ];

  return (
    <nav className="fixed bottom-0 inset-x-0 z-40 glass border-t border-line/70 pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto max-w-[520px] flex items-stretch justify-between px-2">
        {items.map(({ to, label, icon: Icon, badge, end }) => (
          <NavLink
            key={label}
            to={to}
            end={end}
            className={({ isActive }) =>
              `relative flex flex-1 flex-col items-center gap-1 py-2.5 tap ${
                isActive ? "text-primary" : "text-muted"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <div className="relative">
                  <Icon
                    size={22}
                    strokeWidth={isActive ? 2.4 : 1.8}
                    fill={isActive ? "var(--color-primary)" : "none"}
                    fillOpacity={isActive ? 0.14 : 0}
                  />
                  {!!badge && (
                    <span className="absolute -top-1.5 -right-2 min-w-[16px] h-[16px] px-1 rounded-full bg-primary text-white text-[10px] font-semibold flex items-center justify-center">
                      {badge}
                    </span>
                  )}
                </div>
                <span className="text-[11px] font-medium">{label}</span>
                {isActive && <span className="absolute -bottom-0 h-0.5 w-5 rounded-full bg-primary" />}
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
