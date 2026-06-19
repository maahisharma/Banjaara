# Banjara Weaves — E-commerce Platform

A full-stack, production-shaped e-commerce site for **Banjara Weaves**, built with
**Next.js 14 (App Router) + MongoDB (Mongoose) + Razorpay**. Brand system is
modern-minimal-luxury: espresso/gold/ivory palette, serif display type +
clean sans body type, generous whitespace.

---

## 1. Stack

| Layer       | Choice                                   |
|-------------|-------------------------------------------|
| Framework   | Next.js 14, App Router, React Server Components |
| Styling     | Tailwind CSS (custom brand tokens in `tailwind.config.js`) |
| Database    | MongoDB via Mongoose                      |
| Auth        | JWT in an httpOnly cookie, bcrypt password hashing |
| Payments    | Razorpay (Orders API + Checkout.js widget + signature verification) |
| Cart        | React Context + `useReducer`, persisted to `localStorage`, optional server sync for logged-in users |

---

## 2. Getting started (in Cursor or locally)

```bash
# 1. Install dependencies
npm install

# 2. Copy environment variables and fill them in
cp .env.example .env.local
# - MONGODB_URI: get a free cluster at https://www.mongodb.com/cloud/atlas
# - JWT_SECRET: any long random string
# - RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET: from https://dashboard.razorpay.com/app/keys (use TEST keys first)
# - NEXT_PUBLIC_RAZORPAY_KEY_ID: same as RAZORPAY_KEY_ID (exposed to the browser, this is expected/safe)

# 3. Seed the database with categories, sample products, and an admin user
npm run seed
# creates admin login: admin@banjaraweaves.com / ChangeMe123!  (change immediately)

# 4. Run the dev server
npm run dev
# open http://localhost:3000
```

Open this whole folder in **Cursor** — `jsconfig.json` is already set up for
`@/` path imports, and every file has inline comments explaining intent so
Cursor's chat/composer has context to extend things correctly.

---

## 3. Project structure

```
app/
  page.js                     → Homepage (hero, featured, categories, craft story, testimonials)
  shop/page.js                → Product catalog with filters/sort/pagination
  product/[slug]/page.js      → PDP: gallery, variant selector, accordion, related products
  cart/page.js                → Cart (client-side, reads CartContext)
  checkout/page.js            → Shipping form + billing summary + Razorpay/COD
  checkout/success/page.js    → Order confirmation
  login/page.js                → Sign in
  admin/                       → Admin dashboard (protected, role: "admin")
    page.js                    → Stats + recent orders
    products/page.js           → Inventory: edit stock per variant, delete products
    orders/page.js              → Orders: update fulfillment status
  api/                          → All backend routes (see §4)
  layout.js                     → Root layout: fonts, metadata, CartProvider, Navbar/Footer
  sitemap.js / robots.js        → SEO

components/                     → All reusable UI (Navbar, Footer, ProductCard, AddToCartButton, etc.)
context/CartContext.js          → Cart state machine: add / update / remove / clear
models/                         → Mongoose schemas: User, Product, Category, Order, Review
lib/                            → db.js (connection), auth.js (JWT), razorpay.js, data.js (server queries), utils.js
scripts/seed.js                 → Seeds categories + 6 sample products + admin user
```

---

## 4. API routes

| Method | Route | Purpose |
|---|---|---|
| GET/POST | `/api/products` | List (filter/sort/paginate) · Create (admin) |
| GET/PUT/DELETE | `/api/products/:id` | Read by id or slug · Update · Delete (admin) |
| GET/POST | `/api/categories` | List · Create (admin) |
| GET/POST | `/api/orders` | List own/all orders · Create order (validates stock & price server-side) |
| GET/PATCH | `/api/orders/:id` | Read one · Update fulfillment status (admin) |
| GET/POST | `/api/reviews` | List for a product · Submit a review (recomputes product rating) |
| POST | `/api/auth/register` , `/api/auth/login` | Auth, sets httpOnly JWT cookie |
| GET/PUT | `/api/cart` | Persisted cart for logged-in users |
| POST | `/api/payment/razorpay/create-order` | Creates a Razorpay order (server-side, amount trusted from server) |
| POST | `/api/payment/razorpay/verify` | Verifies the HMAC signature Razorpay returns after checkout |

**Security notes already built in:**
- Order totals and stock are re-validated server-side in `POST /api/orders` — the client's cart numbers are never trusted directly.
- Razorpay signature is verified server-side with the key **secret** (never exposed to the browser).
- Admin routes check `role === "admin"` from the JWT, not from client-supplied data.
- Passwords are hashed with bcrypt; auth cookie is httpOnly + sameSite=lax.

---

## 5. Cart logic

`context/CartContext.js` implements the full add/remove/update-quantity logic
client-side (`useReducer`), keyed by `productId + size + color` so the same
product in two variants becomes two separate cart lines. It persists to
`localStorage` so guests don't lose their bag on refresh. `api/cart/route.js`
lets you sync this into the user's account on login if you want cross-device
carts (call `PUT /api/cart` with the local cart right after a successful login).

---

## 6. Payments (Razorpay)

Flow: `components/RazorpayButton.js` → loads `checkout.js` SDK → calls
`POST /api/payment/razorpay/create-order` → opens the Razorpay modal →
on success, calls `POST /api/payment/razorpay/verify` → if verified, the
checkout page calls `POST /api/orders` with the verified payment IDs to
create the final order record and decrement stock.

To go live: swap your `RAZORPAY_KEY_ID`/`SECRET` from test to live keys —
no code changes needed.

---

## 7. Extending this with Cursor

Good next prompts to give Cursor/Claude in this repo:
- "Add a wishlist page that reads `user.wishlist` and lets users remove items"
- "Add Cloudinary image upload to the admin product creation form"
- "Add an order-tracking page at `/track` that looks up an order by orderNumber + email"
- "Add unit tests for the cart reducer in `context/CartContext.js`"
- "Build a proper admin 'Add Product' form that POSTs to `/api/products`"

Each model/route file has comments explaining *why*, not just *what*, so
Cursor's context window has enough to extend consistently with existing
patterns (e.g. server-side stock re-validation, variant keying, etc).

---

## 8. Known placeholders to replace before production

- Product/category images currently point to Unsplash demo URLs — swap for
  real product photography (Cloudinary/S3 recommended, already allow-listed
  in `next.config.mjs`).
- `app/favicon.ico` is not included — add your favicon.
- Default admin password from the seed script must be changed immediately.
- Add a real privacy policy / terms page and link them in the footer.
