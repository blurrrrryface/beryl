# BERYL: Fashion E-Commerce Storefront & Admin Panel

![React 19](https://img.shields.io/badge/React-19-2FB18D?style=flat-square&logo=react&logoColor=white)
![Vite 8](https://img.shields.io/badge/Vite-8-2FB18D?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-2FB18D?style=flat-square&logo=tailwindcss&logoColor=white)
![React Router v7](https://img.shields.io/badge/React_Router-v7-2FB18D?style=flat-square&logo=reactrouter&logoColor=white)

A responsive e-commerce web application built with **React 19**, **Vite
8**, **Tailwind CSS v4**, and **React Router v7**.
Designed as a full client-side storefront with real shopping-cart domain
logic, URL-driven search and filtering, and an interactive CRUD admin
panel backed by a `localStorage` mock API layer.

🔗 **[Live Demo on Vercel](https://beryl-shop.vercel.app/)**

---
## Preview
<img width="800" height="380" alt="lv_0_20261214200745-ezgif com-video-to-gif-converter (1)" src="https://github.com/user-attachments/assets/1f26a522-2e43-4825-8ea3-ac42cdfaeb28" />

<img width="800" height="380" alt="lv_0_20261214200833-ezgif com-video-to-gif-converter" src="https://github.com/user-attachments/assets/653eb0cb-295e-4277-bc06-72a43aa6846c" />


<img width="800" height="384" alt="lv_0_20261214200904-ezgif com-video-to-gif-converter" src="https://github.com/user-attachments/assets/8cbbbb71-224b-4699-b373-9d2a9a2d9042" />

<img width="800" height="378" alt="lv_0_20261214200927-ezgif com-video-to-gif-converter" src="https://github.com/user-attachments/assets/f86f2ff2-641e-47c9-9257-3f814f413911" />






## Key Features & Engineering Highlights

### Storefront & Catalog

- **Category & Sale Filtering:** Dedicated views for Women, Men,
  Accessories, New & Sales, and All products with price sorting, color
  filtering, pagination (`Show more`), empty states, and one-click filter
  reset.
- **URL-Driven Search:** Global header search syncs via query parameters
  (`/all?q=...` using `useSearchParams`), preserving browser history,
  refresh state, and shareable links.
- **Unified Pricing Logic (SSOT):** Single `getFinalPrice()` utility
  powers catalog sorting, product cards, product detail pages, and cart
  calculations—preventing price discrepancies between storefront and
  checkout.
- **Product Detail Experience:** Interactive image gallery, dynamic
  product details drawer, size selector with stock awareness, and related
  recommendations (`You May Also Like`) with clean state reset via React
  `key` remounting.

### Shopping Cart (`CartContext`)

- **Normalized Persistence:** `localStorage` stores only minimal item
  references (`product_id`, `variant_id`, `size`, `quantity`); full product
  data, stock limits, and prices are hydrated dynamically from the catalog.
- **In-Cart Size Switching with Duplicate Merging:** Changing an item's
  size to one already in the cart automatically merges both lines while
  respecting `maxStock`.
- **Dynamic Order Summary:** Real-time calculation of subtotal, promo
  code discounts, 7% sales tax, and conditional free shipping (orders ≥
  `$2000`, otherwise `$10`).

### Admin Panel (`/admin`)

- **Full Client-Side CRUD:** Create multi-variant products with dynamic
  size/quantity rows (`react-hook-form` + `useFieldArray`), drag-and-drop
  image uploads (`react-dropzone`), live table search, and deletion.
- **Isolated Demo Sandbox:** All admin changes persist in the visitor's
  browser via `localStorage`—feel free to add or delete items without
  affecting other visitors.
- **Memory-Safe Image Previews:** Proper `URL.revokeObjectURL` cleanup
  when variants are deleted or published.

### UI / UX & Quality

- **Responsive Design:** Mobile-first adaptations including a slide-out
  navigation drawer, collapsible footer accordion, and mobile-optimized
  cart layout.
- **Auth Forms (Demo Mode):** `Login` and `SignUp` pages with
  `react-hook-form` validation, password visibility toggles, and inline
  feedback.
- **Custom 404 Page & SPA Routing:** Branded `NotFound` route (`*`)
  paired with `vercel.json` rewrites for seamless direct links and page
  refreshes.
- **Clean Static Analysis:** Passes `npm run lint` (ESLint) with 0 errors
  and 0 warnings.

---

## Demo Tips

- **Promo codes in Cart:** `BERYL10` (10% off), `BERYL20` (20% off),
  `BERYL30` (30% off)
- **Admin Panel:** Navigate to `/admin` (or click **ADMIN** in the
  header) to test adding/deleting products and live search.
- **404 Page:** Visit any non-existent route (e.g. `/something-random`)
  to see the custom 404 page.

---

## Tech Stack

- **Core:** React 19, Vite 8
- **Routing:** React Router v7 (`createBrowserRouter`)
- **Styling:** Tailwind CSS v4
- **Forms & Uploads:** React Hook Form, React Dropzone
- **UI & Icons:** React Icons, React Fast Marquee
- **Code Quality:** ESLint (flat config, React Hooks & React Refresh
  rules)

---

## Getting Started

### 1. Clone the repository

```bash
  git clone https://github.com/blurrrrryface/beryl.git
  cd beryl
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start development server

```bash
npm run dev
```

### 4. Run linter / production build

```bash
npm run lint
npm run build
npm run preview
```
