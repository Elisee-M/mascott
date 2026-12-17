# MASCOTT Store

A demo storefront and stock inventory for **MASCOTT Store**, a clothing and thrift shop in Kigali, Rwanda.

> Because you deserve to look fabulous.

No backend: the whole app runs on React with a localStorage data layer, seeded with 12 realistic products.

## Features

### Storefront
- Hero, category strip and featured pieces
- Searchable, filterable product grid
- Product details with sizes, colors, availability and WhatsApp ordering
- About and contact pages, fully responsive

### Inventory (admin)
- PIN login (demo PIN 1234)
- Dashboard with stock value, today's sales and low-stock alerts
- Product management with image compression and per-size/color stock
- Sales with automatic stock reduction and overselling protection
- Restock entries and full history
- Reports: revenue, profit, margin and best sellers

## Stack

- React 18 + Vite
- Tailwind CSS v4
- React Router
- localStorage data layer (easy to swap for Supabase)

## Getting started

Requirements: Node.js 20 or newer.

- Install dependencies: npm install
- Run the dev server: npm run dev
- Build for production: npm run build
- Preview the build: npm run preview

The website is at / and the inventory is at /admin.
