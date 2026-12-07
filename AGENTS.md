# Instructions for AI assistants

This is the Yashvi Fashion website: a static store on GitHub Pages (plain HTML, CSS, JavaScript, no build step, no Python, no backend).

Read `EDITING-GUIDE.md` before making any change. Key points:

1. Store content lives in `assets/js/data.js`: `YF.settings`, `YF.categories`, `YF.products`, `YF.home`, `YF.coupons`, `YF.sizeGuide`.
2. Prices (`price`, `mrp`, shipping values) are integers in paise: ₹1 = 100.
3. Product `id` (YF001, YF002 ...) and `slug` must be unique. Never change an existing `id`: owner photos are stored by id in `photos/products/<id>/<n>.jpg`.
4. A product's `category` must match a `slug` in `YF.categories`.
5. Photos are replaced by uploading files with fixed names to `photos/` (see EDITING-GUIDE.md section 5). Do not edit code to change a photo.
6. Do not change `assets/js/app.js`, `assets/css/style.css` or the HTML shells unless the owner asks for a design or feature change.
7. Keep valid JavaScript syntax. After editing, check that data.js still parses (for example `node --check assets/js/data.js`).
8. When the owner cannot edit the repository directly, return the complete updated file so they can upload it.
