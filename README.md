# Motorbike Rental – static mockup

Open `index.html` in a browser. No build step.

## Structure
- index.html – all 4 views (home, booking, payment, history) + shared header/footer
- css/style.css – design tokens (:root vars), layout, components, responsive rules
- js/data.js – sample bikes and rental history
- js/qr.js – decorative sample QR
- js/app.js – rendering, price calculation, payment timer, hash router
- assets/images/ – bike photos

## Next step for a real product
Replace data.js with API calls, generate the KHQR on the server (ABA PayWay), confirm payment via webhook.
