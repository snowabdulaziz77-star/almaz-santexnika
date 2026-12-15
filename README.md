# ALMAZ SANTEXNIKA

Premium, responsive storefront prototype for the plumbing supplies shop in Shahrixon, Andijan.

## Files
- `index.html` — page structure and Uzbek storefront copy
- `css/style.css` — responsive visual design
- `js/app.js` — sample catalog, search, filters, favorites, cart and demo checkout

## Run locally
Open `index.html` in a browser, or use VS Code Live Server.

## Important: prototype status
This repository currently contains the frontend prototype. Product names, prices and images are demonstration content and must be replaced with the shop's actual inventory.

The checkout currently validates the form in the browser and logs a demo order to the browser console. It does **not** send an order to the shop. Firebase, a secure Telegram bot integration, persistent admin dashboard, live stock and real order notifications are not connected yet. Do not use this demo as a live order-processing system.

## Next implementation steps
1. Confirm the real product list, prices, photos and categories.
2. Add Firebase project configuration and secure database rules.
3. Implement admin authentication and product/order management.
4. Add a Cloudflare Worker for Telegram notifications; never expose the bot token in frontend code.
5. Connect checkout to a server-side validated order endpoint.
6. Test on mobile and desktop, then enable GitHub Pages.

## Shop details currently shown
Andijon viloyati, Shahrixon tumani — Almaz santexnika do‘koni.

Phone number and Telegram link are placeholders until the owner supplies the correct details.