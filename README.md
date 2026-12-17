# ShopVerse - React E-Commerce Demo (DummyJSON)

A production-style e-commerce frontend built with **React + Vite**, **Tailwind CSS**, **Redux Toolkit**,
**TanStack Query**, **React Router**, **Axios**, **React Hook Form** and **React Icons**, using
[DummyJSON](https://dummyjson.com/) as its backend.

## Quick start

Requires Node.js 18+ (20/22 recommended).

```bash
npm install          # install dependencies
npm run dev          # start dev server  -> http://localhost:5173
npm run build        # production build  -> dist/
npm run preview      # serve the production build locally
```

Optional: copy `.env.example` to `.env` to override `VITE_API_BASE_URL`.

## Demo logins

| Type | How |
| --- | --- |
| DummyJSON user | `emilys` / `emilyspass` (the login page also lists more accounts fetched from `GET /users`) |
| Local demo user | Use **Register** - stored only in your browser's localStorage |

Coupons (simulated): `SAVE10` (10% off), `WELCOME20` (20% off), `FREESHIP` (free shipping).
At checkout, the **Demo payment simulator** lets you force a payment success or failure.

## What is real vs. simulated

| Feature | Source |
| --- | --- |
| Products, categories, search, sort, pagination, reviews | **Real** DummyJSON (`/products`, `/products/:id`, `/products/categories`, `/products/category/:slug`, `/products/search`) |
| Login, session check, token refresh | **Real** DummyJSON (`/auth/login`, `/auth/me`, `/auth/refresh`) |
| Profile data, demo-account list | **Real** DummyJSON (`GET /users/:id`, `GET /users`) |
| Cart sync panel (cart page, DummyJSON users) | **Real calls** to `GET /carts/user/:id`, `POST /carts/add`, `PUT`/`PATCH /carts/:id`, `DELETE /carts/:id` - DummyJSON *simulates* writes and does **not** persist them |
| Profile edit | `PUT /users/:id` (simulated by DummyJSON) + saved to localStorage |
| Price filter | Client-side (DummyJSON has no price filter); the full list is fetched once and cached |
| Cart, wishlist, addresses | localStorage (via Redux) |
| Registration, orders, order history, coupons, payments | **Simulated locally** (localStorage / fake gateway). No real payment data is ever collected |

`GET /carts` is implemented in `cartService` but not used by any screen.

## Architecture

Feature-based, four layers per feature (**components / hooks / services / pages**):

```
src/
  app/            store.js (Redux), router.jsx (routes, lazy pages)
  config/         axios.js (central instance + auth/refresh interceptors),
                  queryClient.js, queryKeys.js (reusable key factories)
  shared/         components/, layouts/, hooks/, utils/, constants/, pages/
  features/
    auth/         components/ hooks/ services/ pages/ store/(authSlice)
    products/     components/ hooks/ services/ pages/
    cart/         components/ hooks/ services/ pages/ store/(cartSlice)
    wishlist/     components/ hooks/ services/ pages/ store/(wishlistSlice)
    checkout/     components/ hooks/ services/ pages/ store/(checkoutSlice)
    orders/       components/ hooks/ services/ pages/
    profile/      components/ hooks/ services/ pages/ store/(addressesSlice)
    home/         components/ pages/
```

Rules followed:

- **Services** hold all Axios/localStorage access. **Hooks** hold all TanStack Query logic (`useQuery`, `useQueries`, `useMutation`, invalidation, cache updates). **Pages/components** only consume hooks.
- **TanStack Query = server state** (products, categories, user profile, remote carts, orders-as-queries). **Redux = client state** (session, cart `{id, quantity}`, wishlist ids, addresses, checkout UI).
  Redux never stores product data: cart and wishlist resolve products through shared query-cache entries (`useProductsByIds`).
- `queryClient.js`: `staleTime` 5 min, `gcTime` 30 min, no retries on 4xx, no refetch on window focus.
- Mutations: login, register, profile update, remote cart create/update/delete, coupon validation, place order (payment -> order), cancel order. Orders/profile caches are invalidated or updated after mutations.
- Protected routes: `/checkout`, `/order-success/:id`, `/account/*`. Guests are redirected to `/login` and returned afterwards.

## Pages

Home, Shop, Category (`/category/:slug`), Product details, Search results, Cart, Wishlist, Login, Register,
Checkout, Order success, My orders, Profile, Address management, 404.

## Known limitations

- DummyJSON does not persist writes, so everything beyond reads is local/simulated (see table above).
- Order status is only `Processing` or `Cancelled`; there is no delivery lifecycle.
- Product images load from DummyJSON's CDN, so an internet connection is required.
