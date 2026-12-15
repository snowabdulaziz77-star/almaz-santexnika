# ALMAZ SANTEXNIKA

Premium, responsive Uzbek-language storefront showcase for the plumbing shop in Shahrixon, Andijan.

## Project files
- `index.html` — storefront structure, metadata and content
- `css/style.css` — responsive design and accessibility styles
- `js/app.js` — sample catalog, search, categories, sorting, favorites, cart and demo form
- `favicon.svg` — brand favicon

## Run locally
Open `index.html` in a browser or use VS Code Live Server.

## Current status — presentation prototype
This repository is a **frontend presentation prototype**, not a live order-processing system.

- Product names, images and prices are sample data. Confirm and replace them with the shop's actual inventory before publishing as a live catalog.
- Search, category filters, sorting, product details, favorites and cart are browser-side demo features. Cart and favorites are stored in localStorage.
- The checkout form is demonstrative only. It does not send customer data to the shop, Firebase or Telegram.
- No live inventory, admin dashboard, customer order database or Telegram notifications are connected.
- Do not treat a submitted demo form as a real order.

## Security
- Firestore rules deny public order creation.
- Admin writes require a trusted Firebase Authentication custom claim.
- Never place service-account credentials, Telegram bot tokens or server secrets in frontend code or the public repository.
- Do not weaken Firestore or Storage rules to make the demo appear functional.

## Business information
- Business: ALMAZ SANTEXNIKA
- Location: Andijon viloyati, Shahrixon tumani
- Currency: UZS
- Shop contact: Axmedov Donyor, +998 97 990 55 00 (tap-to-call link is shown on the storefront). Telegram destination is still needed for automated order notifications.

## Before accepting real orders
1. Replace all sample products, prices and photos with owner-confirmed inventory.
2. Add the Firebase Web App configuration using public client config only.
3. Implement a trusted server endpoint that validates product IDs, current prices, stock and customer input.
4. Configure secure Firebase Auth admin access and test Firestore/Storage rules.
5. Configure Telegram credentials as server-side secrets, never in browser code.
6. Test the full order lifecycle on desktop and mobile.
7. Deploy only after security and end-to-end tests pass.

## Deployment
Firebase Hosting is configured in `firebase.json`. A deployment must be run by an authenticated Firebase CLI account with access to project `almaz-santexnika`. A GitHub commit alone does not update the hosted site unless a deployment workflow is configured and succeeds.
