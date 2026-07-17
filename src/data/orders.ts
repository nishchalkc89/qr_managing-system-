export type PastOrder = {
  id: string;
  date: string;
  status: "active" | "completed" | "cancelled";
  items: { foodId: string; qty: number }[];
  total: number;
  customerName?: string;
  customerPhone?: string;
};

export const pastOrders: PastOrder[] = [
  {
    id: "TM-58109",
    date: "Jul 1, 2026 · 8:12 PM",
    status: "completed",
    items: [
      { foodId: "chicken-biryani", qty: 1 },
      { foodId: "mocktail-mojito", qty: 2 },
    ],
    total: 780,
  },
  {
    id: "TM-57990",
    date: "Jun 26, 2026 · 1:45 PM",
    status: "completed",
    items: [
      { foodId: "margherita-pizza", qty: 1 },
      { foodId: "chocolate-lava-cake", qty: 1 },
    ],
    total: 620,
  },
  {
    id: "TM-57654",
    date: "Jun 18, 2026 · 7:30 PM",
    status: "cancelled",
    items: [{ foodId: "bbq-platter", qty: 1 }],
    total: 780,
  },
];
