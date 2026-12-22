# Cup of Joy

A responsive, multilingual (English, Tamil, Hindi) café storefront with menu search, customizations, vouchers, drink and snack pairings, Takeaway / Dine in / Delivery customer details, and **Cashfree Payment Gateway** (Sandbox & Production).

## Run locally

Install Node.js 24 or newer and open a terminal in the project folder. Start the app with `npm start` and open [http://127.0.0.1:3000](http://127.0.0.1:3000). On Windows you can use `npm.cmd start` if PowerShell blocks the npm script shim. The project uses Node.js built-ins and needs no npm dependencies or Docker.

## Enable Cashfree Payments

1. Open the [Cashfree Merchant Dashboard](https://merchant.cashfree.com/) (**Sandbox** for testing, or **Production** for live payments).
2. Go to **Payment Gateway → Developers → API Keys** and generate your **App ID** (`Client ID`) and **Secret Key** (`Client Secret`).
3. Copy `.env.example` to `.env` in the project folder and set:
   ```env
   CASHFREE_APP_ID=your_app_id
   CASHFREE_SECRET_KEY=your_secret_key
   CASHFREE_ENV=sandbox
   PORT=3000
   ```
   Set `CASHFREE_ENV=production` when using Production keys. Keep `.env` private (it is ignored by git).
4. Restart the Node.js process after saving `.env`.
5. Add items, enter customer details, and choose **Tap to Pay**. The Cashfree JS SDK v3 modal opens right on the page.

The server calculates the payable amount (including the ₹30 Delivery fee when Delivery is selected), validates customer details, creates the Cashfree order, and verifies payment status (`PAID` / `SUCCESS`) directly with Cashfree before confirming the receipt. Checkout sessions are stored in `data/orders.sqlite` (`cashfree_orders` table). The **Receipt** button shows the latest confirmed receipt saved in that browser.

## Menu photography

The six new menu photos are bundled in `assets/images/`. Built-in ImageGen produced a six-panel contact sheet of iced pistachio latte, sparkling peach iced tea, grilled paneer tikka melt, loaded makhani fries, a brownie sundae, and a sea-salt chocolate chunk cookie.
