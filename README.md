# Vanguard Marketplace — Frontend Prototype

A 100% client-side, white-label multi-user e-commerce prototype built with **Vite**, **React**, and **Tailwind CSS**. No Firebase, no backend APIs, no external payment SDKs.

## Quick Start

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (typically `http://localhost:5173`).

## Demo Profiles (Login Page)

Click any profile card — no password validation:

| Profile | Email | Access |
|---------|-------|--------|
| **Admin Master Owner** | admin@store.com | All products, global orders, theme settings |
| **Clothing Vendor** | clothing_seller@store.com | Own vendor products only |
| **Standard Customer** | buyer@customer.com | Browse, cart, simulated checkout |

## Features

- **Local state simulation** — Products, cart, and orders persist in `localStorage`
- **Dynamic theming** — Admin can change primary/secondary colors (applied as CSS variables)
- **Product variants** — Apparel (sizes/colors) and stone/industrial (custom attribute key-value pairs)
- **Razorpay UI simulation** — UPI/card modal with success/failure callbacks
- **Mobile responsive** — Hamburger drawer navigation, adaptive product grid (1→4 columns)

## Project Structure

```
src/
  context/
    AuthContext.jsx    # Mock role-based auth
    ShopContext.jsx    # Products, cart, orders, theme
  data/
    mockData.js        # Seed data (6 products, 3 profiles)
  layouts/
    ShopLayout.jsx     # Header, mobile drawer, footer
  pages/
    Login.jsx
    Shop.jsx
    ProductDetail.jsx
    Cart.jsx
    Orders.jsx
    admin/Dashboard.jsx
  components/
    PaymentModal.jsx
    ProductCard.jsx
```

## Tech Stack

- Vite 8
- React 19
- React Router 7
- Tailwind CSS 4

## Deploy on Vercel

This app uses client-side routing (`/login`, `/shop`, etc.). Vercel must serve `index.html` for all routes — `vercel.json` in the repo handles that.

**Vercel project settings:**
- Framework Preset: **Vite**
- Build Command: `npm run build`
- Output Directory: `dist`

After connecting the GitHub repo, redeploy once `vercel.json` is on `main`.
