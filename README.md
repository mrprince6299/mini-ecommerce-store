# Cartlane — Mini E-Commerce Store

An interactive mini e-commerce web application built with **HTML5**, **CSS3**, **Vanilla JavaScript (ES6+)**, and **LocalStorage** for InternCircle Project 05.

## Features

- **Dynamic product catalog**: Renders 8 products from a centralized `PRODUCTS` array with local SVG product illustrations and INR (`₹`) formatting via `Intl.NumberFormat`.
- **Category filtering & live search**: Filter by `All Products`, `Accessories`, `Home & Living`, `Tech Essentials`, or `Lifestyle`, and search by product name, category, or description.
- **Interactive shopping cart drawer**: Add items, increment/decrement quantities, auto-remove at zero, remove items directly, and calculate item counts and subtotals automatically.
- **LocalStorage persistence**: Saves cart state under `cartlane_cart_v1` with safe recovery for empty or malformed storage data.
- **Checkout preview modal**: Displays itemized order summary, validates customer name, email, and address, and generates a demo order reference without processing real payments.
- **Accessible & responsive**: Semantic landmarks, keyboard `Escape` handling for drawer/modal/mobile menu, ARIA live announcements, and `prefers-reduced-motion` support across `320px`–`1440px`.

## Technologies

- HTML5, CSS3 (Flexbox, CSS Grid, Custom Properties), Vanilla JavaScript (ES6+), Browser `localStorage`

## Project Structure

```text
project-05/
├── assets/
│   ├── hero-essentials.svg
│   └── p-*.svg
├── index.html
├── styles.css
├── script.js
├── README.md
└── .gitignore
```

## Run Locally

```bash
python -m http.server 4176 --directory M:\internsip\project-05
```

Then open `http://localhost:4176` in your browser.

## Live Demo

- GitHub: `https://github.com/mrprince6299/mini-ecommerce-store`
- Live Website: `https://mini-ecommerce-store-khaki.vercel.app`
