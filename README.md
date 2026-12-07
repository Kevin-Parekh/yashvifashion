# Yashvi Fashion Storefront (static frontend)

Women's western wear store frontend for Yashvi Fashion. Plain HTML, CSS and JavaScript. No build step. Ready for GitHub Pages.

> This is a **demo frontend**. Cart, wishlist, account, orders and newsletter signups are stored only in the visitor's browser (localStorage). No real payments, emails or shipments happen. Live selling needs the backend described in the PRD (server, database, Razorpay webhooks, inventory reservations, admin).

## Pages

| Page | File |
|---|---|
| Home (hero slider, category slider, latest styles, promo tiles, store band, lookbook, testimonials, WhatsApp band) | index.html |
| Shop, collections, categories, search (filters, sort, pagination, shareable URL) | shop.html |
| Product (multi photo swipe gallery, full screen viewer, all photos grid, WhatsApp inquiry, variants, size guide) | product.html?slug=... |
| Cart (quantity, coupon, free shipping bar) and slide out cart drawer | cart.html |
| Checkout (validation, PIN code, mock payment gateway) | checkout.html |
| Payment success, pending, failure, retry | order-status.html |
| Order detail, tracking, cancellation and return request, guest lookup | order.html |
| Wishlist | wishlist.html |
| Login, register, password reset, profile, addresses, order history | account.html |
| About, Contact (call, WhatsApp, map, form that opens WhatsApp), Shipping, Returns, Privacy, Terms, 404 | about.html, contact.html, policy.html?p=..., 404.html |

Demo coupons: `WELCOME10` (10% off above ₹999), `YASHVI100` (₹100 off above ₹1,499).

## Run locally (no Python, no install)

Plain HTML, CSS and JavaScript only. Two options:

1. Double click `index.html` to open it in Chrome, Edge or Safari.
2. Or in VS Code install the **Live Server** extension, right click `index.html` and choose **Open with Live Server**.

Libraries: Swiper 11 (sliders) is bundled in `assets/vendor/swiper/`, so nothing loads from npm or a build tool. Sample product photos load from Unsplash over the internet.

## Publish on GitHub Pages

1. Sign in at https://github.com and click **New repository** (https://github.com/new). Name it `yashvifashion`, set it to **Public**, click **Create repository**.
2. Upload the files (easiest, no Git needed): on the new repo page click **uploading an existing file**, drag in everything inside this folder (all `.html` files, `assets` folder, `robots.txt`, `.nojekyll`), then click **Commit changes**. Do not upload `1.jpeg`, `2.jpeg`, `3.jpeg`, `logo.jpeg` or the PRD PDF.
   Or with Git in Terminal, inside this folder:
   ```bash
   git init
   git add .
   git commit -m "Yashvi Fashion website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/yashvifashion.git
   git push -u origin main
   ```
3. In the repo open **Settings > Pages**. Under **Build and deployment** set Source **Deploy from a branch**, Branch **main**, folder **/ (root)**, click **Save**.
4. Wait 1 to 2 minutes and refresh. The live link appears at the top: `https://<your-username>.github.io/yashvifashion/`
5. To update later, upload the changed files again (or `git add . && git commit -m "update" && git push`).
6. Custom domain (optional): Settings > Pages > Custom domain, enter `www.yourdomain.com`, then at your domain provider add a CNAME record `www` pointing to `<your-username>.github.io`.

## Owner editing guide

To change products, prices, categories or photos by hand or with an AI assistant, read `EDITING-GUIDE.md` (AI tools also read `AGENTS.md`). On the live site, `photo-guide.html` is the Owner guide with the product list and copy-ready AI prompts.

## Replacing photos (for the store owner, no coding)

Every photo has a fixed file name inside the `photos` folder. Upload your photo with that exact name and it replaces the sample photo automatically. If a file is missing, the sample photo shows instead.

1. Open `photo-guide.html` on your live site (for example `https://<your-username>.github.io/yashvifashion/photo-guide.html`). It lists every photo slot with its file name and shows which ones are already yours (green).
2. Take the photo (portrait for products), shrink it to under 300 KB at https://squoosh.app (MozJPEG, width 1200).
3. Rename it exactly, small letters, `.jpg`. Examples:
   1. `photos/products/YF004/1.jpg` first photo of product YF004 (shown on product cards)
   2. `photos/products/YF004/2.jpg`, `3.jpg` ... up to `12.jpg` more gallery photos
   3. `photos/home/slide-1.jpg` to `slide-4.jpg` homepage slider (wide, 1920 x 1000)
   4. `photos/home/promo-1.jpg` to `promo-3.jpg`, `photos/home/store.jpg`, `photos/home/lookbook-1.jpg` to `lookbook-8.jpg`
   5. `photos/home/category-tops.jpg` (one per category slug), `photos/about/banner.jpg`, `photos/about/photo-1.jpg` to `photo-6.jpg`, `photos/contact/banner.jpg`
4. On GitHub open the repository, go into the folder (create it with Add file > Create new file and type `photos/products/YF004/x` if it does not exist yet), then Add file > Upload files, drop the photo, Commit changes.
5. Wait 1 to 2 minutes and refresh the site.

The full list is also in `photos/HOW-TO-ADD-PHOTOS.txt`.

## Editing content (no coding needed beyond this file)

Everything lives in `assets/js/data.js`:

1. **Store settings**: email, phone, announcement messages, free shipping threshold, shipping fee, return window. Set `demoMode: false` to hide the demo strip.
2. **Products**: copy a product block. Prices are in paise (₹1,299 = `129900`). `mrp` only if it is a genuine earlier price. `stock` overrides per `"Colour|Size"`, otherwise `defaultStock` is used. Set `demo: false` once real.
3. **Sample photos**: every product has an `images` list of sample photos (Unsplash, Indian models, matched to category). Your own photos in the `photos` folder override them automatically (see above), so you normally do not need to edit this list. Each entry is either an online sample photo `U("unsplash-id")` or a local photo `IMG + "name"`. For your own photos save `name.webp` (900×1200) and `name-sm.webp` (450×600) in `assets/images/products/`. Add as many entries as you like: all of them show in the product gallery, swipe view, full screen viewer and "All photos" grid. Then set `demo: false` to remove the "Sample photo" badge.
4. **Homepage**: `YF.home` in the same file holds the hero slides, promo tiles, lookbook photos, store photo and testimonials (the testimonials are samples, replace with real reviews).
5. **Contact and WhatsApp**: `phone`, `whatsapp`, `address`, `hours` in `YF.settings`. Every WhatsApp button uses `whatsapp` (918160477696).
6. **Categories, coupons, size guide**: same file.

`products-import-template.csv` shows the column layout for future bulk import in the backend version.

## Structure

```
index.html, shop.html, product.html, ...   page shells
assets/css/style.css                       all styles
assets/js/data.js                          catalog, settings, content
assets/js/app.js                           header, footer, cart, pages
assets/images/brand, assets/images/products
```

## Design

Clean white Shopify style storefront: Jost typeface, thin dividers, square black buttons, pill size selectors, round colour swatches, 3:4 product cards with quick add, scroll reveal animations, sticky header that hides on scroll. Brand accents taken from the Yashvi Fashion logo (beige, charcoal, muted rose). Mobile first with filter drawer, menu drawer and cart drawer. Keyboard focus states and reduced motion supported.

## Not included (needs backend)

Real payments (Razorpay), webhook verification, server side stock reservation, admin panel, emails, real accounts, GST invoices, courier integration. See the PRD for the full backend plan.
