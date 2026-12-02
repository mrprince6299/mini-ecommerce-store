# Cartlane — Modern Lifestyle E-Commerce Storefront

A redesigned, editorial mini e-commerce web application built with **HTML5**, **CSS3**, **Vanilla JavaScript (ES6+)**, and **LocalStorage** for InternCircle Project 05.

## Features

- **Editorial Storefront**: Rotating announcement bar, sticky header with search/account/wishlist/cart controls, full-width lifestyle hero, 6 category tiles, Best Sellers, Promotional Workspace Edit banner, New Arrivals, Trending Collection, Why Choose Cartlane, Sample Customer Reviews, Editorial Brand Story, and Newsletter demo.
- **Real Local Product Photography**: 21 unique photographs stored locally in `assets/`.
- **Advanced Filtering & Sorting**: Filter by category, price range, and minimum rating; search with live product suggestions; sort by Featured, Price (Low–High / High–Low), Popularity, or Newest.
- **Product Quick-View Modal**: Variant selection, quantity picker, `Add to Cart`, `Buy Now`, delivery/return demo info, Related Products, and automatic Recently Viewed tracking.
- **Persistent Wishlist & Shopping Cart**: Saved in `localStorage` (`cartlane_wishlist_v1`, `cartlane_cart_v1`, `cartlane_recent_v1`) with live badge counts, quantity controls, savings calculation, and shipping threshold (`Free` over ₹1,999).
- **Multi-Step Checkout Preview**: 3-step validated checkout (Customer Info → Shipping Address → Order Summary & Demo Payment Method) with honest demo confirmation.

## Photography & Attribution

All 21 product and lifestyle photographs stored locally in `assets/` were sourced via the [Openverse](https://openverse.org/) public catalog under commercial-use permissive licenses (including `rawpixel`, `StockSnap`, `WordPress Photo Directory`, and `Wikimedia Commons`).

## Project Structure

```text
project-05/
├── assets/          # 21 local product & lifestyle photographs
├── index.html
├── styles.css
├── script.js
├── README.md
└── .gitignore
```

## Run Locally

```bash
python -m http.server 4177 --directory M:\internsip\project-05
```

Then open `http://localhost:4177` in your browser.

## Live Demo

- **GitHub Repository**: https://github.com/mrprince6299/mini-ecommerce-store
- **Live Website**: https://mini-ecommerce-store-khaki.vercel.app
