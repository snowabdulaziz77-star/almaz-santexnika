# ALMAZ SANTEXNIKA

Premium, responsive Uzbek-language storefront for the plumbing shop in Shahrixon, Andijan.

## Project files
- `index.html` — storefront structure and content
- `css/style.css` — responsive design and accessibility styles
- `js/app.js` — sample catalog, search, filters, favorites, cart and checkout integration
- `functions/telegram-worker.js` — Cloudflare Worker order API (KV storage + Telegram notification)

## Current status
The storefront and order API source are in GitHub. The Worker still needs to be deployed and configured in Cloudflare before real checkout can work.

- Product names, images and prices are demo data. Confirm actual inventory and prices with the shop owner before accepting real orders.
- The browser sends product IDs and quantities only. The Worker calculates prices from its own server-side catalog.
- The Worker stores orders in Cloudflare KV for 90 days and sends a Telegram notification to the configured chat.
- Checkout remains in demo mode while `ORDER_API_URL` in `js/app.js` is empty.
- No Firebase order database or admin dashboard is connected yet.

## Cloudflare setup
Follow [ADMIN_AND_FIREBASE_SETUP.md](ADMIN_AND_FIREBASE_SETUP.md) for KV binding, Worker deployment and secret configuration.

Required Worker settings:
- KV binding: `ORDERS`
- Secret: `TELEGRAM_BOT_TOKEN`
- Secret: `TELEGRAM_CHAT_ID`
- Variable: `ALLOWED_ORIGIN`

After deployment, set the Worker HTTPS URL in `ORDER_API_URL` in `js/app.js`.

## Security
- Never put the Telegram bot token in frontend code, GitHub, or chat.
- Never weaken Firestore or Storage rules to make checkout appear functional.
- Keep customer order details private; KV order records expire after 90 days.
- A Telegram notification is not confirmation of stock or final pricing. The shop must confirm the order with the customer.

## Business information
- Business: ALMAZ SANTEXNIKA
- Location: Andijon viloyati, Shahrixon tumani
- Shop contact: Axmedov Donyor, +998 97 990 55 00
- Telegram bot: [@AlmazSantexnikaBot](https://t.me/AlmazSantexnikaBot)
