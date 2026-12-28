# English-Bolo-website
Website of English Bolo app

Mobile-first, Bengali-first static website. Each page is a separate HTML file.

## Pages / Razorpay information URLs

After deployment, these are the public page URLs (replace `https://YOUR-DOMAIN` with your actual domain):

1. About Us: `https://YOUR-DOMAIN/about.html`
2. Contact Us: `https://YOUR-DOMAIN/contact.html`
3. Pricing Details: `https://YOUR-DOMAIN/pricing.html`
4. Terms & Conditions: `https://YOUR-DOMAIN/terms.html`
5. Privacy Policy: `https://YOUR-DOMAIN/privacy.html`
6. Refund & Cancellation: `https://YOUR-DOMAIN/refund.html`

Additional pages: Home (`index.html`) and FAQ (`faq.html`).

## Before submitting the site for Razorpay review

**Do not submit the site with placeholders.** In `contact.html`, replace all bracketed items with:
- A working support email address
- A working phone/WhatsApp number
- Full postal/contact address (including city, state and PIN code)
- Actual support hours

Confirm that the seller identity, pricing, product description, refund terms and contact information are accurate and consistent with your Razorpay account and any applicable legal/tax requirements. These pages are a practical website draft, not a guarantee of Razorpay approval; Razorpay may request additional details or changes.

## Deployment

Upload the complete `english-bolo-website` folder contents to the document root of your static host (for example GitHub Pages, Cloudflare Pages, Netlify or a normal web host). Keep the `css` and `js` folders in the same relative locations. Enable HTTPS and test every page on a phone.

## Payment integration status

The website is static. `pricing.html` includes the Razorpay Checkout loader and `js/payment.js` contains a safe integration scaffold, but **live payments are not enabled by this package alone**.

A secure backend must implement:

- `POST /api/create-order`: accept a known plan ID, look up its amount on the server (do not trust browser-supplied price), create a Razorpay Order using the server-side Key Secret, and return `orderId`, amount in paise, currency and Key ID.
- `POST /api/verify-payment`: verify the Razorpay signature on the server using the Key Secret; never trust a browser callback alone.
- A Razorpay webhook endpoint: verify webhook signature and reconcile payment status idempotently.
- Account provisioning only after verified payment. Generate unique credentials securely on the server and deliver them through a suitable secure channel. Do not expose passwords, Key Secret, webhook secret or database credentials in HTML/JavaScript.

Set the public Razorpay Key ID in `js/config.js` after backend deployment. Never place the Key Secret in any public file. If backend endpoints are not available, leave payment disabled and accept enquiries through the Contact page.

## Plans

| Class | Price | Validity |
|---|---:|---|
| VI | ₹360 | 1 year |
| VII & VIII | ₹420 | 1 year |
| IX & X | ₹540 | 1 year |
| XI & XII | ₹780 | 1 year |

## App feature wording

Website descriptions are based on the supplied English-Bolo app source: story reading, English text-to-speech, Bengali-script phonetic transliteration, Bengali translation and voice-recognition reading practice. Check that these features remain available in the live app before publishing.

## Accessibility and language

The site is Bengali-first, responsive and uses large touch targets. It loads the Hind Siliguri font from Google Fonts; if the font service is unavailable, system sans-serif fonts are used.
