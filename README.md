# Cup of Joy

A responsive café storefront with menu search, customizations, vouchers, drink and snack pairings, and Razorpay Standard Checkout (Test Mode or Live Mode).

## Run locally

Install Node.js 24 or newer, extract the project, and open a terminal in the project folder. Start the app with `npm start` and open [localhost:3000](http://localhost:3000). On Windows you can use `npm.cmd start` if PowerShell blocks the npm script shim. The project uses Node.js built-ins and needs no npm dependencies or Docker.

## Enable Razorpay

1. Open the Razorpay Dashboard (**Test Mode** or **Live Mode**) and generate an API Key ID and Key Secret.
2. Copy `.env.example` to `.env` in the project folder (already created locally). Set `RAZORPAY_KEY_ID` to your Key ID (`rzp_test_...` or `rzp_live_...`) and `RAZORPAY_KEY_SECRET` to its corresponding secret. Keep `.env` private.
3. In the Razorpay Dashboard, configure automatic payment capture. Restart the Node.js process after saving `.env`.
4. Add items and choose **Pay with Razorpay**. For test keys, follow the [Razorpay test-payment guide](https://razorpay.com/docs/payments/payment-gateway/quick-integration/integration-steps) for supported test methods. A captured payment produces a receipt accessible from the navigation.

The server calculates the payable amount, creates the Razorpay order and checks capture. It also checks the payment signature when Checkout returns a success callback. Checkout sessions are stored in `data/orders.sqlite`. The **Receipt** button shows the latest confirmed receipt saved in that browser. This build accepts both test (`rzp_test_...`) and live (`rzp_live_...`) keys — use live keys only with real payments enabled and after verifying your checkout flow in Test Mode. It records payment status and does not send orders to a kitchen or report preparation progress.

## Menu photography

The six new menu photos are bundled in `assets/images/`. Built-in ImageGen produced a six-panel contact sheet of iced pistachio latte, sparkling peach iced tea, grilled paneer tikka melt, loaded makhani fries, a brownie sundae, and a sea-salt chocolate chunk cookie. The prompt requested centered dishes in separate panels, warm cream linens, neutral ceramics, sunlit side lighting, and a layout free of text and graphics.
