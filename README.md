# MASCOTT Store

A demo storefront and stock inventory for **MASCOTT Store**, a clothing and thrift shop in Musanze, Rwanda.

> Because you deserve to look fabulous.

No backend: the whole app runs on React with a localStorage data layer, seeded with 12 realistic products.

## Features

### Storefront
- Hero, category strip and featured pieces
- Searchable, filterable product grid
- Product details with sizes, colors, availability and WhatsApp ordering
- Order requests from any product with a short form
- About and contact pages, fully responsive

### Inventory (admin)
- PIN login (demo PIN 1234)
- Dashboard with stock value, today's sales and low-stock alerts
- Product management with image compression and per-size/color stock
- Sales with automatic stock reduction and overselling protection
- Orders page for customer requests (call, mark done, delete)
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

## Demo access

- Admin: /admin · PIN 1234
- Seed data: 12 products, 5 sales and 2 restocks
- Images uploaded in the admin are compressed and stored as data URLs
- Reset the demo from the dashboard, or clear the localStorage key "mascott-store:v1"

## Project structure

- src/lib/db.js - all data access and persistence (the only file that touches localStorage)
- src/lib/seed.js - the 12 seeded products plus demo sales and restocks
- src/lib/analytics.js - inventory value, sales summaries, best sellers and report helpers
- src/hooks/useStore.js - React hooks that subscribe to the data store
- src/components - shared UI and public website components
- src/pages - public pages (home, shop, product, order, about, contact)
- src/admin - inventory layout, forms and pages

## Switching to Supabase

Components never touch localStorage directly. They use the hooks in src/hooks/useStore.js and the functions exported by src/lib/db.js (getProducts, addProduct, updateProduct, deleteProduct, recordSale, recordRestock, ...).

To move to Supabase:

1. Create the tables (products with a variants JSON column, sales, restocks).
2. Reimplement the exported functions in src/lib/db.js with Supabase queries.
3. Keep the same function signatures and the UI keeps working.
4. Replace the admin PIN check with Supabase Auth.

## Brand

- Colors: ink #111111, gold #D9963A, cream #FAF7F2
- WhatsApp / Phone: +250 781 175 223
- Location: Musanze, Rwanda

Built as a demo. All prices are in Rwandan francs (RWF).
