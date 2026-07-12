import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { pastOrders, type PastOrder } from "../data/orders";

type OrdersState = {
  orders: PastOrder[];
  addOrder: (order: PastOrder) => void;
};

const OrdersContext = createContext<OrdersState | null>(null);

export function OrdersProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<PastOrder[]>(pastOrders);

  const addOrder = (order: PastOrder) => setOrders((prev) => [order, ...prev]);

  const value = useMemo(() => ({ orders, addOrder }), [orders]);

  return <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>;
}

export function useOrders() {
  const ctx = useContext(OrdersContext);
  if (!ctx) throw new Error("useOrders must be used within OrdersProvider");
  return ctx;
}
