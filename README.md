# The Mist — QR Table Ordering PWA

A premium, mobile-first Progressive Web App for restaurant table ordering. Scan a table's QR code, browse the menu, order, pay, and track your food — all from the table.

## Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4
- React Router v7
- lucide-react icons

## Getting started

```bash
npm install
npm run dev
```

Open `http://localhost:5173/table/12` to simulate scanning table 12's QR code (or start at `/` for the scan landing screen).

## Features

- Home, Menu (search/filter/sort), Food Details, Cart, Checkout, Payment Success, Order Tracking, Order History, Profile
- Full English / Nepali localization
- Light and dark themes (persisted)
- Nepal-relevant payment methods (eSewa, Khalti, IME Pay, ConnectIPS, FonePay, cash, card)
- Call-waiter / request-water / request-bill assistance sheet
- Live order history that reflects orders you actually place

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — type-check and build for production
- `npm run preview` — preview the production build locally
