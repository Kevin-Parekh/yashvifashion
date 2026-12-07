/* Yashvi Fashion store data.
   Edit this file to change products, categories, banners, coupons and store settings.
   Full instructions for the owner and for AI assistants: EDITING-GUIDE.md (also open photo-guide.html on the site).
   Money is stored in integer paise (₹1 = 100 paise). */
window.YF = window.YF || {};

YF.settings = {
  storeName: "Yashvi Fashion",
  currency: "INR",
  email: "",                                 // add a contact email if you have one
  phone: "+91 81604 77696",
  whatsapp: "918160477696",                  // used for all WhatsApp buttons (country code + number, no +)
  address: "Bhavnagar, Gujarat, India",
  city: "Bhavnagar",
  hours: "Monday to Saturday, 10:30 AM to 8:30 PM",   // placeholder: confirm real store timings
  instagram: "#",
  announcement: ["New arrivals every week", "WhatsApp us on +91 81604 77696 for orders and inquiries", "Premium western wear from Bhavnagar"],
  freeShippingAbove: 99900,                  // ₹999
  shippingFee: 7900,                         // ₹79
  priceMin: 50000, priceMax: 200000,          // ₹500 to ₹2,000
  returnWindowDays: 7,
  codEnabled: false,
  demoMode: true                             // shows demo notices, no real payments
};

YF.categories = [
  { slug: "tops", name: "Tops" },
  { slug: "shirts", name: "Shirts" },
  { slug: "dresses", name: "Dresses" },
  { slug: "co-ord-sets", name: "Co-ord Sets" },
  { slug: "jeans", name: "Jeans" },
  { slug: "trousers", name: "Trousers" },
  { slug: "skirts", name: "Skirts" },
  { slug: "jackets", name: "Jackets" },
  { slug: "jumpsuits", name: "Jumpsuits" }
];

YF.collections = [
  { slug: "new-arrivals", name: "New Arrivals" },
  { slug: "sale", name: "Sale" },
  { slug: "bestsellers", name: "Latest Styles" }
];

YF.coupons = {
  WELCOME10: { type: "percent", value: 10, minSpend: 99900, label: "10% off on orders above ₹999 (demo coupon)" },
  YASHVI100: { type: "fixed", value: 10000, minSpend: 149900, label: "₹100 off on orders above ₹1,499 (demo coupon)" }
};

YF.serviceablePins = /^[1-9][0-9]{5}$/;     // replace with real PIN code rules

/* Size guide. Body = your body measurement. Garment = flat measurement of the garment. Inches. */
YF.sizeGuide = {
  sizes: ["XS", "S", "M", "L", "XL", "XXL", "3XL"],
  body: { Bust: [32, 34, 36, 38, 40, 42, 44], Waist: [26, 28, 30, 32, 34, 36, 38], Hip: [35, 37, 39, 41, 43, 45, 47] },
  garment: { Chest: [34, 36, 38, 40, 42, 44, 46], Length: [25, 25.5, 26, 26.5, 27, 27.5, 28], Shoulder: [13.5, 14, 14.5, 15, 15.5, 16, 16.5] }
};

const IMG = "assets/images/products/";
/* Online sample photo (Unsplash). Replace with your own photo path, e.g. IMG + "my-photo". */
const U = id => "https://images.unsplash.com/photo-" + id;
const C = {
  black: { name: "Black", hex: "#1c1c1c" }, white: { name: "White", hex: "#f7f5f0" }, pink: { name: "Pink", hex: "#e2557f" },
  lavender: { name: "Lavender", hex: "#9e93a8" }, beige: { name: "Beige", hex: "#d6c3ad" }, rose: { name: "Dusty Rose", hex: "#c9939b" },
  navy: { name: "Navy", hex: "#26324d" }, olive: { name: "Olive", hex: "#6d6a3e" }, blue: { name: "Denim Blue", hex: "#5b7aa6" },
  maroon: { name: "Maroon", hex: "#6b1f2e" }, sage: { name: "Sage", hex: "#a3b19b" }, mustard: { name: "Mustard", hex: "#c9a13b" },
  grey: { name: "Grey", hex: "#8d8d8d" }, ivory: { name: "Ivory", hex: "#efe9dc" }, brown: { name: "Brown", hex: "#7a5a43" }
};
const ALL = ["XS", "S", "M", "L", "XL", "XXL", "3XL"];

/* stock: object "Color|Size": qty. Anything missing uses defaultStock. */
function P(o) {
  o.price = o.price; o.images = o.images || []; o.defaultStock = o.defaultStock ?? 6; o.stock = o.stock || {};
  return o;
}

YF.products = [
  P({ id: "YF001", slug: "pink-stripe-wrap-shirt", name: "Pink Stripe Wrap Shirt", category: "shirts", collections: ["new-arrivals", "bestsellers"],
    price: 129900, colors: [C.pink], sizes: ["M", "L", "XL", "XXL", "3XL"], fit: "Relaxed", fabric: "Cotton blend",
    care: "Machine wash cold. Do not bleach. Warm iron.",
    description: "Bold candy stripes in a wrap style collar shirt with a gathered side tie waist and voluminous three quarter sleeves. Pairs well with black wide leg trousers for work or brunch.",
    images: [IMG + "pink-stripe-wrap-shirt", IMG + "pink-stripe-wrap-shirt-detail-1", IMG + "pink-stripe-wrap-shirt-detail-2"], stock: { "Pink|3XL": 0 }, added: "2026-12-01", demo: false }),
  P({ id: "YF002", slug: "lavender-embroidered-shirt", name: "Lavender Embroidered Shirt", category: "shirts", collections: ["new-arrivals", "bestsellers"],
    price: 109900, colors: [C.lavender], sizes: ["L", "XL", "XXL", "3XL"], fit: "Oversized", fabric: "Crinkle viscose",
    care: "Hand wash cold. Dry in shade. Do not iron on embroidery.",
    description: "A soft lavender grey button down with a V neckline and a hand embellished leaf motif in metallic thread. Easy oversized fit with folded sleeves.",
    images: [IMG + "lavender-embroidered-shirt", IMG + "lavender-embroidered-shirt-detail-1", IMG + "lavender-embroidered-shirt-detail-2"], added: "2026-11-28", demo: false }),
  P({ id: "YF003", slug: "leaf-print-peplum-top", name: "Leaf Print Peplum Top", category: "tops", collections: ["new-arrivals", "bestsellers"],
    price: 99900, colors: [C.beige], sizes: ["M", "L", "XL", "XXL"], fit: "Fitted waist, peplum hem", fabric: "Satin crepe",
    care: "Hand wash cold. Do not wring. Low iron.",
    description: "Beige satin crepe top with a berry leaf print, notched lapel collar, puff sleeves and pearl buttons. The tailored waist flares into a gentle peplum.",
    images: [IMG + "leaf-print-peplum-top", IMG + "leaf-print-peplum-top-detail-1", IMG + "leaf-print-peplum-top-detail-2"], added: "2026-11-25", demo: false }),

  P({ id: "YF004", images: [U("1743330449081-68448c7599f0"), U("1616583936499-d4116e7e2e76"), U("1654249706507-1672b6233489"), U("1607189200597-4d0923ef98c6")],  slug: "linen-blend-shirt-dress", name: "Linen Blend Shirt Dress", category: "dresses", collections: ["new-arrivals"], price: 179900,
    colors: [C.sage, C.ivory], sizes: ALL.slice(1, 6), fit: "Regular", fabric: "Linen blend", care: "Machine wash gentle.",
    description: "Midi length shirt dress with a self tie belt and side pockets.", added: "2026-11-20", demo: true }),
  P({ id: "YF005", images: [U("1660811006970-6fa72cd22175"), U("1745737602995-6c92c75b581c"), U("1660196817411-e89aa03f92fe"), U("1663392851457-b15c3482c9d9"), U("1661436170168-7ce82d649532")],  slug: "tiered-floral-maxi-dress", name: "Tiered Floral Maxi Dress", category: "dresses", collections: ["sale"], price: 149900, mrp: 189900,
    colors: [C.rose, C.navy], sizes: ALL.slice(0, 5), fit: "Flowy", fabric: "Rayon", care: "Hand wash cold.",
    description: "Square neck tiered maxi in a small floral print.", added: "2026-10-15", demo: true }),
  P({ id: "YF006", images: [U("1668238226906-03e306554f13"), U("1598272208961-3d6f9d18f048"), U("1747264465820-87d6c1a0692c"), U("1578127761298-17247e4a7ab0")],  slug: "ribbed-knit-bodycon-dress", name: "Ribbed Knit Bodycon Dress", category: "dresses", collections: [], price: 119900,
    colors: [C.black, C.brown], sizes: ALL.slice(0, 5), fit: "Bodycon", fabric: "Cotton rib knit", care: "Machine wash cold.",
    description: "Stretchy rib knit dress with a crew neck and knee length hem.", added: "2026-10-02", demo: true }),
  P({ id: "YF007", images: [U("1660067262025-271603ac1283"), U("1661875155834-d1871e603ab8"), U("1659319164149-5cfe8a495cb8"), U("1622782045716-a05bcc4f5ae8")],  slug: "basic-square-neck-top", name: "Basic Square Neck Top", category: "tops", collections: ["sale"], price: 59900, mrp: 79900,
    colors: [C.white, C.black, C.rose], sizes: ALL, fit: "Slim", fabric: "Cotton lycra", care: "Machine wash cold.",
    description: "Everyday square neck top with short sleeves.", added: "2026-09-10", demo: true }),
  P({ id: "YF008", images: [U("1652205211105-66f3dcc94af5"), U("1682683067633-190ac6961144"), U("1788200588252-e8a1d9d2fbfa"), U("1630544309199-2a267e22b7ac")],  slug: "puff-sleeve-crop-top", name: "Puff Sleeve Crop Top", category: "tops", collections: ["new-arrivals"], price: 69900,
    colors: [C.ivory, C.mustard], sizes: ALL.slice(0, 5), fit: "Cropped", fabric: "Poplin", care: "Machine wash cold.",
    description: "Cropped poplin top with smocked back and puff sleeves.", added: "2026-11-18", demo: true }),
  P({ id: "YF009", images: [U("1589785157215-127232cf9dca"), U("1589785148112-83debe32a7ff"), U("1693746944313-882e6d8d47e6"), U("1730513007475-40fefb93f23b")],  slug: "classic-oversized-white-shirt", name: "Classic Oversized White Shirt", category: "shirts", collections: [], price: 89900,
    colors: [C.white, C.blue], sizes: ALL, fit: "Oversized", fabric: "Cotton poplin", care: "Machine wash warm.",
    description: "Crisp drop shoulder shirt with a curved hem.", added: "2026-08-22", demo: true }),
  P({ id: "YF010", images: [U("1764764860028-fd5bee169217"), U("1768289222413-2ed4528bee86"), U("1768289222451-cec8c9d42fe0"), U("1768289222810-49f8e027b2d8"), U("1768289222779-d2e209a825b2")],  slug: "satin-print-co-ord-set", name: "Satin Print Co-ord Set", category: "co-ord-sets", collections: ["new-arrivals"], price: 199900,
    colors: [C.maroon, C.navy], sizes: ALL.slice(1, 7), fit: "Relaxed", fabric: "Satin", care: "Dry clean recommended.",
    description: "Printed satin shirt with matching straight pants.", added: "2026-11-22", demo: true }),
  P({ id: "YF011", images: [U("1769063382750-a025d7ad6d5f"), U("1769063382610-6be8acb7552f"), U("1769063382633-ef27742cf2a1"), U("1766556514169-3fa2d0a9be26"), U("1766556514106-4692a9b81fc7")],  slug: "cotton-lounge-co-ord-set", name: "Cotton Lounge Co-ord Set", category: "co-ord-sets", collections: ["sale"], price: 129900, mrp: 159900,
    colors: [C.beige, C.grey], sizes: ALL.slice(0, 6), fit: "Relaxed", fabric: "Cotton", care: "Machine wash cold.",
    description: "Half sleeve top with drawstring pants.", added: "2026-09-30", demo: true }),
  P({ id: "YF012", images: [U("1648322332223-2b772db71933"), U("1665811009463-546ecc29869c"), U("1608482624067-b20f8b0cb08c"), U("1536318533971-7a25565daefc"), U("1475178626620-a4d074967452")],  slug: "high-rise-straight-jeans", name: "High Rise Straight Jeans", category: "jeans", collections: [], price: 139900,
    colors: [C.blue, C.black], sizes: ["26", "28", "30", "32", "34", "36"], fit: "Straight", fabric: "Cotton denim", care: "Wash inside out.",
    description: "Five pocket high rise jeans in a straight leg.", added: "2026-09-05", demo: true }),
  P({ id: "YF013", images: [U("1788200588042-587f6221ea4a"), U("1739302232315-b841f62c0293"), U("1788200588160-4fb24b54e69b"), U("1768745534147-dc039e89074f")],  slug: "wide-leg-denim-jeans", name: "Wide Leg Denim Jeans", category: "jeans", collections: ["new-arrivals"], price: 159900,
    colors: [C.blue], sizes: ["26", "28", "30", "32", "34", "36"], fit: "Wide leg", fabric: "Cotton denim", care: "Wash inside out.",
    description: "Full length wide leg jeans with a clean front.", added: "2026-11-15", demo: true }),
  P({ id: "YF014", images: [U("1764846344349-2bdf437443fe"), U("1600704514170-57dc236e7a1e"), U("1650003775770-5e852b47741c"), U("1601373736270-7170b1975cf0")],  slug: "black-wide-leg-trousers", name: "Black Wide Leg Trousers", category: "trousers", collections: ["bestsellers"], price: 99900,
    colors: [C.black, C.navy, C.beige], sizes: ALL, fit: "Wide leg", fabric: "Poly crepe", care: "Machine wash cold.",
    description: "High waist pull on trousers with an elasticated back.", added: "2026-10-20", demo: true }),
  P({ id: "YF015", images: [U("1599505043552-fa95de5548ac"), U("1598913869600-ed6df6320309"), U("1599505043379-ebe3eb44d563"), U("1619914775880-73fc2dc96379")],  slug: "pleated-formal-trousers", name: "Pleated Formal Trousers", category: "trousers", collections: [], price: 119900,
    colors: [C.grey, C.olive], sizes: ALL.slice(0, 6), fit: "Tapered", fabric: "Suiting blend", care: "Dry clean recommended.",
    description: "Front pleat trousers with belt loops and side pockets.", added: "2026-08-12", demo: true }),
  P({ id: "YF016", images: [U("1582800093065-3bca10dd2c98"), U("1632900818098-647d0b8e8fb9"), U("1666278536318-41a58c9f5d6b")],  slug: "satin-midi-slip-skirt", name: "Satin Midi Slip Skirt", category: "skirts", collections: ["new-arrivals"], price: 89900,
    colors: [C.rose, C.black, C.ivory], sizes: ALL.slice(0, 5), fit: "Bias cut", fabric: "Satin", care: "Hand wash cold.",
    description: "Bias cut midi skirt with an elastic waist.", added: "2026-11-10", demo: true }),
  P({ id: "YF017", images: [U("1585042573362-7bd12a4bee3e"), U("1776409670989-e1dd3e7c663e"), U("1582800093065-3bca10dd2c98")],  slug: "denim-a-line-skirt", name: "Denim A Line Skirt", category: "skirts", collections: ["sale"], price: 79900, mrp: 99900,
    colors: [C.blue], sizes: ALL.slice(0, 5), fit: "A line", fabric: "Cotton denim", care: "Wash inside out.",
    description: "Button front denim skirt above the knee.", added: "2026-07-28", demo: true }),
  P({ id: "YF018", images: [U("1587155471946-9e8d4d1132fa"), U("1655930701549-12beed73f8b5"), U("1613255832728-b976fe513c5a"), U("1709542441696-e6f05e31ad12"), U("1604070620679-ba73cdefb0d3")],  slug: "cropped-denim-jacket", name: "Cropped Denim Jacket", category: "jackets", collections: [], price: 169900,
    colors: [C.blue, C.white], sizes: ALL.slice(0, 5), fit: "Cropped", fabric: "Cotton denim", care: "Wash inside out.",
    description: "Classic trucker jacket in a cropped length.", added: "2026-09-18", demo: true }),
  P({ id: "YF019", images: [U("1610312823530-de469e7c6122"), U("1603370928866-e15805756740"), U("1619914775880-73fc2dc96379"), U("1633792701237-50863b9f0cf2"), U("1686776762256-7ee0e5f3080f")],  slug: "longline-blazer-jacket", name: "Longline Blazer Jacket", category: "jackets", collections: ["bestsellers"], price: 189900,
    colors: [C.beige, C.black], sizes: ALL.slice(0, 6), fit: "Relaxed", fabric: "Suiting blend", care: "Dry clean only.",
    description: "Single button longline blazer with padded shoulders.", added: "2026-10-28", demo: true }),
  P({ id: "YF020", images: [U("1599483459723-45dac3861601"), U("1546789614-904c63c89c3a"), U("1710972200550-b4021d80c30d"), U("1793154882049-1978eac7397c")],  slug: "belted-utility-jumpsuit", name: "Belted Utility Jumpsuit", category: "jumpsuits", collections: ["new-arrivals"], price: 179900,
    colors: [C.olive, C.black], sizes: ALL.slice(0, 6), fit: "Regular", fabric: "Cotton twill", care: "Machine wash cold.",
    description: "Collared jumpsuit with patch pockets and a waist belt.", added: "2026-11-26", demo: true }),
  P({ id: "YF021", images: [U("1768803968260-3dab844c1476"), U("1768803968271-06b01687c53b"), U("1768803968262-320d4752966f"), U("1768803968289-3b01745ab74c"), U("1768982596880-67459057a9ee")],  slug: "halter-neck-jumpsuit", name: "Halter Neck Jumpsuit", category: "jumpsuits", collections: [], price: 159900,
    colors: [C.maroon, C.navy], sizes: ALL.slice(0, 5), fit: "Wide leg", fabric: "Georgette", care: "Hand wash cold.",
    description: "Halter neck wide leg jumpsuit with a back zip.", added: "2026-10-08", demo: true, defaultStock: 0 })
];

/* Homepage content. Swap images and text without touching code.
   Each image can be an online URL (U("...")) or your own file path without extension (IMG + "name"). */
YF.home = {
  /* Slides: "portrait: true" shows a standing (portrait) photo framed on the right on computers, full screen on phones. */
  slides: [
    { eyebrow: "New Season 2027", title: "Premium Western Wear", script: "for every woman", text: "Handpicked tops, shirts, dresses and co-ords from Bhavnagar's favourite women's boutique.", cta: { label: "Shop New Arrivals", href: "shop.html?collection=new-arrivals" }, image: IMG + "pink-stripe-wrap-shirt-hero", portrait: true },
    { eyebrow: "Workwear Edit", title: "Power Dressing", script: "made easy", text: "Tailored blazers, crisp shirts and wide leg trousers for the modern working woman.", cta: { label: "Shop Workwear", href: "shop.html?category=jackets" }, image: U("1610312823530-de469e7c6122") },
    { eyebrow: "Summer Dresses", title: "Flowy and Fresh", script: "dresses you'll love", text: "Floral maxis, shirt dresses and easy midis for brunch, holidays and every day in between.", cta: { label: "Shop Dresses", href: "shop.html?category=dresses" }, image: U("1660811006970-6fa72cd22175") },
    { eyebrow: "Visit our store", title: "Yashvi Fashion", script: "Bhavnagar", text: "Walk in, try on and find your fit. Or simply WhatsApp us and we'll help you choose.", cta: { label: "Inquire on WhatsApp", href: "whatsapp" }, image: U("1441984904996-e0b6ba687e04") }
  ],
  promo: [
    { title: "Shirts and Tops", text: "Everyday staples from ₹599", href: "shop.html?category=tops", image: U("1589785157215-127232cf9dca") },
    { title: "Co-ord Sets", text: "Matching sets, zero effort", href: "shop.html?category=co-ord-sets", image: U("1764764860028-fd5bee169217") },
    { title: "Denim Stories", text: "Jeans, jackets and skirts", href: "shop.html?category=jeans", image: U("1655930701549-12beed73f8b5") }
  ],
  lookbook: ["1660196817411-e89aa03f92fe", "1650003775770-5e852b47741c", "1768289222470-d769796edc14", "1604070620679-ba73cdefb0d3", "1546789614-904c63c89c3a", "1607189200597-4d0923ef98c6", "1764846344349-2bdf437443fe", "1743330449081-68448c7599f0"].map(U),
  storeImage: U("1761090617068-f1b3257d27ad"),
  /* SAMPLE reviews: replace with real customer reviews (Google or WhatsApp) before launch. */
  testimonials: [
    { name: "Priya S.", city: "Bhavnagar", text: "Beautiful collection and the quality is far better than what I find online. The staff helped me pick the perfect size." },
    { name: "Kinjal P.", city: "Ahmedabad", text: "Ordered two shirts on WhatsApp and got photos of every angle before buying. Fast reply and lovely packing." },
    { name: "Riya M.", city: "Bhavnagar", text: "My go to store for office wear. Stylish, comfortable and the prices are very reasonable for this quality." },
    { name: "Hetal D.", city: "Surat", text: "The co-ord set I bought gets compliments every time I wear it. Will definitely shop again." }
  ]
};
