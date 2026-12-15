# ALMAZ SANTEXNIKA

Premium, responsive Uzbek-language storefront for the plumbing shop in Shahrixon, Andijan.

## Project files
- `index.html` — storefront
- `css/style.css` — responsive storefront styles
- `js/app.js` — catalog, search, filters, favorites, cart and checkout
- `functions/telegram-worker.js` — Cloudflare Worker order API, KV storage, Telegram notifications and protected admin API
- `admin.html` — private admin dashboard interface
- `ADMIN_PANEL_SETUP.md` — steps to deploy Worker updates and enable admin access

## Current functionality
- Customers can submit an order from the storefront.
- Worker validates product IDs and quantities, calculates sample prices server-side, stores orders in KV for 90 days and sends a Telegram notification.
- Admin dashboard lists saved orders, searches and filters them, shows basic statistics, and updates order statuses.
- Admin API requires the Cloudflare Worker secret `ADMIN_TOKEN`; the browser sends it as a Bearer token and keeps it in session storage only.

## Important deployment note
GitHub Pages publishing the repository does **not** automatically update the separately deployed Cloudflare Worker. The Worker source in `functions/telegram-worker.js` must be copied into the Cloudflare Worker editor and deployed. Add `ADMIN_TOKEN` as a Worker secret before using the dashboard. Follow [ADMIN_PANEL_SETUP.md](ADMIN_PANEL_SETUP.md).

Required Worker settings:
- KV binding: `ORDERS`
- Secrets: `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`, `ADMIN_TOKEN`
- Variable: `ALLOWED_ORIGIN=https://snowabdulaziz77-star.github.io`

## Pricing and privacy
- Product names, images and prices are demo data. Confirm actual inventory and prices with the shop owner before accepting real orders.
- Customer contact details are stored in KV for up to 90 days.
- Never put Telegram credentials or the admin key in frontend code, GitHub, or chat.
- Telegram notifications do not confirm stock or final pricing; the shop must confirm each order with the customer.
- The initial admin panel does not yet include user roles, audit logs, or rate limiting.

## Business information
- Business: ALMAZ SANTEXNIKA
- Location: Andijon viloyati, Shahrixon tumani
- Shop contact: Axmedov Donyor, +998 97 990 55 00
- Telegram bot: [@AlmazSantexnikaBot](https://t.me/AlmazSantexnikaBot)
