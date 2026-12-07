# Yashvi Fashion website: editing guide

This guide is for the store owner and for any AI assistant (ChatGPT, Claude, Gemini, Copilot) that edits this website.
The site is plain HTML, CSS and JavaScript. There is no build step, no database and no Python. Every change is saved by editing a file and uploading it to GitHub. The live site updates 1 to 2 minutes later.

## 1. Where everything lives

| What you want to change | File | Section in the file |
|---|---|---|
| Product name, price, sale price, category, sizes, colours, description, stock | `assets/js/data.js` | `YF.products = [ ... ]` |
| Categories (Tops, Shirts, Dresses ...) | `assets/js/data.js` | `YF.categories = [ ... ]` |
| Phone, WhatsApp number, address, store hours, top announcement bar, shipping fee | `assets/js/data.js` | `YF.settings = { ... }` |
| Homepage slider text, promo tiles, testimonials | `assets/js/data.js` | `YF.home = { ... }` |
| Discount coupons | `assets/js/data.js` | `YF.coupons = { ... }` |
| Size chart | `assets/js/data.js` | `YF.sizeGuide = { ... }` |
| Photos (products, homepage, About, Contact) | `photos/` folder | fixed file names, see section 5 |
| About page text | `about.html` | text inside `<main>` |
| Contact page text | `contact.html` | text inside `<main>` |
| Shipping, returns, privacy, terms text | `assets/js/app.js` | `Pages.policy`, object `docs` |
| Colours and look of the site | `assets/css/style.css` | |

In almost every case only `assets/js/data.js` and the `photos/` folder need to change. Leave `assets/js/app.js` alone unless asked.

## 2. Product fields (in `YF.products`)

Each product is one block that starts with `P({` and ends with `}),`. Example:

```js
P({ id: "YF004", slug: "linen-blend-shirt-dress", name: "Linen Blend Shirt Dress", category: "dresses", collections: ["new-arrivals"], price: 179900,
  colors: [C.sage, C.ivory], sizes: ALL.slice(1, 6), fit: "Regular", fabric: "Linen blend", care: "Machine wash gentle.",
  description: "Midi length shirt dress with a self tie belt and side pockets.", images: [U("1743330449081-68448c7599f0")], added: "2026-11-20", demo: true }),
```

| Field | Meaning | Rules |
|---|---|---|
| `id` | Product code, also the photo folder name | Unique. Format `YF` + number, for example `YF022`. Never reuse or change an existing id (its photos are in `photos/products/<id>/`). |
| `slug` | Web address of the product page (`product.html?slug=...`) | Unique, small letters, words joined with `-`, no spaces. |
| `name` | Product name shown to customers | Any text. |
| `category` | Which category it belongs to | Must match a `slug` in `YF.categories`, for example `"tops"`. |
| `collections` | Extra lists the product appears in | Any of `"new-arrivals"`, `"sale"`, `"bestsellers"`. Use `[]` for none. |
| `price` | Selling price | **In paise. ₹1 = 100.** ₹1,299 is `129900`. ₹999 is `99900`. |
| `mrp` | Old price, shown crossed out | Optional, also in paise, must be higher than `price`. Remove it to stop showing a sale. Add `"sale"` to `collections` to list it under Sale. |
| `colors` | Colour options | Pick from the list `C` near the top of data.js: `C.black, C.white, C.pink, C.lavender, C.beige, C.rose, C.navy, C.olive, C.blue, C.maroon, C.sage, C.mustard, C.grey, C.ivory, C.brown`. To add a new colour, add a line to `C` like `teal: { name: "Teal", hex: "#2a7f7f" }`. |
| `sizes` | Size options | A list such as `["S", "M", "L", "XL"]`. `ALL` means XS to 3XL. Jeans use waist sizes like `["28", "30", "32"]`. |
| `fit`, `fabric`, `care`, `description` | Text on the product page | Any text. `fit` also appears in the Fit filter. |
| `images` | Sample photos used until the owner uploads real ones | Owner photos in `photos/products/<id>/1.jpg` etc. replace these automatically. Can be `[]`. |
| `stock` | Stock for a specific colour and size | Optional, for example `{ "Pink|3XL": 0 }` means Pink 3XL is sold out. |
| `defaultStock` | Stock for every colour and size not listed in `stock` | Number. Default 6. `0` marks the whole product sold out. |
| `added` | Date added, `YYYY-MM-DD` | Products added in the last 30 days get a "New" badge. |
| `demo` | `true` shows a "Sample photos" label | Set `false` once real photos are uploaded. |

## 3. How to do common changes

**Change a price.** Find the product by name, change `price`. ₹1,499 becomes `price: 149900`.

**Put a product on sale.** Set `mrp` to the old price and `price` to the new price, and add `"sale"` to `collections`.
Example: was ₹1,299, now ₹999: `price: 99900, mrp: 129900, collections: ["sale"]`.

**Rename a product.** Change `name`. Keep `id`. Changing `slug` is optional (old shared links would stop working).

**Move a product to another category.** Change `category` to another category slug, for example `"shirts"`.

**Mark sold out.** Add `defaultStock: 0`. To mark one size sold out: `stock: { "Black|M": 0 }`.

**Add a product.** Copy the last product block, paste it before the closing `];` of `YF.products`, then change: a new unique `id` (next number, for example `YF022`), a new unique `slug`, `name`, `category`, `price` in paise, `colors`, `sizes`, texts, `added` (today's date), `images: []`, `demo: false`. Make sure every block except the last ends with `}),` and the last one ends with `})`. Then upload photos as `photos/products/YF022/1.jpg`, `2.jpg` ...

**Remove a product.** Delete its whole `P({ ... }),` block. Optionally delete its `photos/products/<id>/` folder.

**Add a category.** Add a line inside `YF.categories`, for example `{ slug: "kurtis", name: "Kurtis" },`. It appears automatically in the menu, the filters and the homepage category slider. Optional photo: `photos/home/category-kurtis.jpg`.

**Rename a category.** Change only `name`. Keep `slug` so products stay linked.

**Remove a category.** First move or delete every product whose `category` is that slug, then delete the category line.

**Change phone or WhatsApp.** In `YF.settings` change `phone` (shown to customers) and `whatsapp` (country code + number, digits only, for example `"918160477696"`). Also update the number written inside `about.html` and `contact.html` if it changed.

## 4. Safety rules (for the owner and for AI)

1. Keep the commas, quotes and brackets exactly as in the other products. One missing comma stops the whole site from loading.
2. Prices are always whole numbers in paise. No `₹`, no commas inside numbers.
3. `id` and `slug` must be unique.
4. Every `category` value must exist in `YF.categories`.
5. Do not rename or move files and folders.
6. After editing, open the site and check the homepage, the All Products page and one product page. If the page is blank, undo the last change (on GitHub: the file's History, then revert, or upload the previous file again).

## 5. Photos

Photos have fixed file names inside the `photos` folder. Upload a photo with that name and it replaces the sample automatically. No code change is needed.

| Photo | File name |
|---|---|
| Product photos (portrait, about 1200 x 1600) | `photos/products/<id>/1.jpg`, `2.jpg` ... up to `12.jpg`. `1.jpg` is the main photo on product cards. |
| Homepage slider (wide, 1920 x 1000) | `photos/home/slide-1.jpg` to `slide-4.jpg` |
| Homepage promo tiles | `photos/home/promo-1.jpg` to `promo-3.jpg` |
| Homepage store section | `photos/home/store.jpg` |
| Homepage lookbook | `photos/home/lookbook-1.jpg` to `lookbook-8.jpg` |
| Category circles | `photos/home/category-<category slug>.jpg`, for example `category-tops.jpg` |
| About page | `photos/about/banner.jpg`, `photos/about/photo-1.jpg` to `photo-6.jpg` |
| Contact page | `photos/contact/banner.jpg` |

Rules: small letters, `.jpg` ending, under 300 KB (shrink at https://squoosh.app). The page `photo-guide.html` on the live site shows every slot and which ones already use the owner's photo.

## 6. How to edit manually on GitHub (no software needed)

1. Open your repository on github.com.
2. To edit text or prices: click `assets`, then `js`, then `data.js`, then the pencil icon (Edit). Use Ctrl+F (Cmd+F on Mac) to find the product name. Make the change, then click **Commit changes**.
3. To upload photos: open the folder (for example `photos/products/YF004`), click **Add file > Upload files**, drop the photo, click **Commit changes**. If the folder does not exist, click **Add file > Create new file** and type `photos/products/YF004/readme.txt`, write anything, commit, then upload into that folder.
4. Wait 1 to 2 minutes and refresh the website.

## 7. How to use an AI to make changes

Give the AI this file (`EDITING-GUIDE.md`) and the file it needs to change (usually `assets/js/data.js`), then ask in plain words. Ask the AI to return the **complete updated file**, then upload that file to GitHub in place of the old one.

Ready to copy prompts:

1. `Read EDITING-GUIDE.md. In data.js change the price of "Pink Stripe Wrap Shirt" to ₹1,399. Return the full updated data.js.`
2. `Read EDITING-GUIDE.md. In data.js put "Satin Midi Slip Skirt" on sale: old price ₹899, new price ₹699, and add it to the Sale collection. Return the full updated data.js.`
3. `Read EDITING-GUIDE.md. Add a new product to data.js: name "Mustard Ruffle Top", category tops, price ₹849, colours mustard and white, sizes S to XL, fit Regular, fabric Georgette, care "Hand wash cold", description "Ruffle neckline top with puff sleeves.", added today, demo false. Use the next free id. Tell me the id so I can upload photos to photos/products/<id>/. Return the full updated data.js.`
4. `Read EDITING-GUIDE.md. Add a new category "Kurtis" with slug kurtis to data.js and move "Classic Oversized White Shirt" into it. Return the full updated data.js.`
5. `Read EDITING-GUIDE.md. Rename the product "Basic Square Neck Top" to "Everyday Square Neck Top". Keep the id. Return the full updated data.js.`
6. `Read EDITING-GUIDE.md. Remove the product "Halter Neck Jumpsuit" from data.js. Return the full updated data.js.`
7. `Read EDITING-GUIDE.md. Mark size XL of "Lavender Embroidered Shirt" as sold out. Return the full updated data.js.`
8. `Read EDITING-GUIDE.md. Change the store hours to "Monday to Sunday, 11 AM to 9 PM" and the first homepage slide heading to "Festive Collection". Return the full updated data.js.`
9. `Read EDITING-GUIDE.md. Which file name should I use to replace the second photo of "Wide Leg Denim Jeans"?`
10. `Read EDITING-GUIDE.md and data.js. List all products with their id, category and price in rupees.`

If the AI can edit the repository directly (for example an AI coding tool connected to GitHub), say: `Follow EDITING-GUIDE.md. <your change>. Commit the change with a short message.`

## 8. Product list (quick reference)

The live page `photo-guide.html` always shows the current list of products with their id, category, price and photo file names.
