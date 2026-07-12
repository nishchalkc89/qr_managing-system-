import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { getItem, type CustomizationOption } from "../data/menu";

export type CartLine = {
  cartId: string;
  foodId: string;
  qty: number;
  customizations: CustomizationOption[];
  note?: string;
};

type CartState = {
  lines: CartLine[];
  addItem: (foodId: string, qty: number, customizations: CustomizationOption[], note?: string) => void;
  updateQty: (cartId: string, qty: number) => void;
  removeItem: (cartId: string) => void;
  clear: () => void;
  totalItems: number;
  subtotal: number;
  lineTotal: (line: CartLine) => number;
};

const CartContext = createContext<CartState | null>(null);

const customizationsTotal = (customizations: CustomizationOption[]) =>
  customizations.reduce((sum, c) => sum + c.price, 0);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);

  const addItem = (foodId: string, qty: number, customizations: CustomizationOption[], note?: string) => {
    setLines((prev) => [
      ...prev,
      { cartId: `${foodId}-${Date.now()}`, foodId, qty, customizations, note },
    ]);
  };

  const updateQty = (cartId: string, qty: number) => {
    setLines((prev) =>
      qty <= 0 ? prev.filter((l) => l.cartId !== cartId) : prev.map((l) => (l.cartId === cartId ? { ...l, qty } : l))
    );
  };

  const removeItem = (cartId: string) => setLines((prev) => prev.filter((l) => l.cartId !== cartId));
  const clear = () => setLines([]);

  const lineTotal = (line: CartLine) => {
    const item = getItem(line.foodId);
    if (!item) return 0;
    return (item.price + customizationsTotal(line.customizations)) * line.qty;
  };

  const totalItems = lines.reduce((sum, l) => sum + l.qty, 0);
  const subtotal = lines.reduce((sum, l) => sum + lineTotal(l), 0);

  const value = useMemo(
    () => ({ lines, addItem, updateQty, removeItem, clear, totalItems, subtotal, lineTotal }),
    [lines]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
