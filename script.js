(() => {
  "use strict";

  const CART_KEY = "cartlane_cart_v1";
  const WISHLIST_KEY = "cartlane_wishlist_v1";
  const RECENT_KEY = "cartlane_recent_v1";
  const FREE_SHIPPING_THRESHOLD = 1999;
  const SHIPPING_FEE = 99;

  const ANNOUNCEMENTS = [
    "Complimentary shipping on orders over ₹1,999 · Thoughtful everyday essentials",
    "The Workspace Edit — Save up to 20% on selected desk & tech tools",
    "Frontend E-Commerce Showcase · Interactive cart, wishlist & demo checkout"
  ];

  const CATEGORIES = [
    { name: "Home & Living", image: "assets/cat-home.jpg" },
    { name: "Accessories", image: "assets/cat-accessories.jpg" },
    { name: "Tech Essentials", image: "assets/cat-tech.jpg" },
    { name: "Lifestyle", image: "assets/cat-lifestyle.jpg" },
    { name: "Workspace", image: "assets/cat-workspace.jpg" },
    { name: "Travel Essentials", image: "assets/cat-travel.jpg" }
  ];

  const PRODUCTS = [
    {
      id: "cl-tote-01",
      name: "Heritage Leather Tote",
      category: "Accessories",
      price: 2499,
      originalPrice: 2999,
      rating: 4.8,
      reviews: 124,
      popularity: 98,
      isNew: false,
      collections: ["best-seller"],
      badge: "Best Seller",
      variants: ["Espresso", "Saddle Tan", "Charcoal"],
      image: "assets/prod-tote.jpg",
      description: "Full-grain vegetable-tanned leather carryall sized for a 14-inch laptop and daily essentials."
    },
    {
      id: "cl-mug-02",
      name: "Stoneware Coffee Mug",
      category: "Home & Living",
      price: 699,
      originalPrice: 849,
      rating: 4.7,
      reviews: 89,
      popularity: 92,
      isNew: false,
      collections: ["best-seller"],
      badge: "Popular",
      variants: ["Sandstone", "Slate"],
      image: "assets/prod-mug.jpg",
      description: "Wheel-thrown 320 ml ceramic mug with a matte exterior glaze and balanced handle."
    },
    {
      id: "cl-tray-03",
      name: "Minimalist Wooden Tray",
      category: "Workspace",
      price: 1499,
      originalPrice: 1799,
      rating: 4.6,
      reviews: 54,
      popularity: 85,
      isNew: true,
      collections: ["new-arrival", "trending"],
      badge: "New",
      variants: ["Walnut", "Natural Ash"],
      image: "assets/prod-tray.jpg",
      description: "Hand-finished solid timber valet tray designed to keep keys, pens, and desk tools tidy."
    },
    {
      id: "cl-cable-04",
      name: "Braided USB-C Cable (1.5m)",
      category: "Tech Essentials",
      price: 599,
      originalPrice: null,
      rating: 4.5,
      reviews: 112,
      popularity: 88,
      isNew: false,
      collections: ["best-seller"],
      badge: null,
      variants: ["Obsidian", "Stone"],
      image: "assets/prod-cable.jpg",
      description: "Reinforced woven nylon USB-C to USB-C charging cable supporting 100W power delivery."
    },
    {
      id: "cl-bottle-05",
      name: "Insulated Steel Bottle",
      category: "Lifestyle",
      price: 1199,
      originalPrice: 1499,
      rating: 4.9,
      reviews: 163,
      popularity: 96,
      isNew: false,
      collections: ["best-seller", "trending"],
      badge: "Best Seller",
      variants: ["Forest", "Matte Black", "Brushed Steel"],
      image: "assets/prod-bottle.jpg",
      description: "Double-wall 500 ml stainless steel flask keeping beverages cold for 18 hours or hot for 12."
    },
    {
      id: "cl-notebook-06",
      name: "Linen Hardcover Notebook",
      category: "Lifestyle",
      price: 549,
      originalPrice: null,
      rating: 4.7,
      reviews: 76,
      popularity: 84,
      isNew: true,
      collections: ["new-arrival"],
      badge: "New",
      variants: ["Oatmeal", "Sage"],
      image: "assets/prod-notebook.jpg",
      description: "Lay-flat A5 dot-grid journal with 160 pages of 100 gsm acid-free archival paper."
    },
    {
      id: "cl-stand-07",
      name: "Anodized Laptop Stand",
      category: "Workspace",
      price: 2199,
      originalPrice: 2699,
      rating: 4.8,
      reviews: 141,
      popularity: 95,
      isNew: false,
      collections: ["best-seller", "trending"],
      badge: "Best Seller",
      variants: ["Space Gray", "Silver"],
      image: "assets/prod-stand.jpg",
      description: "Precision-milled aluminum riser elevating laptops to an ergonomic eye level."
    },
    {
      id: "cl-pouch-08",
      name: "Structured Travel Organizer",
      category: "Travel Essentials",
      price: 1599,
      originalPrice: 1899,
      rating: 4.6,
      reviews: 67,
      popularity: 89,
      isNew: true,
      collections: ["new-arrival"],
      badge: "New",
      variants: ["Chestnut", "Black"],
      image: "assets/prod-pouch.jpg",
      description: "Weather-resistant leather and canvas organizer with dedicated sleeves for adapters and passports."
    },
    {
      id: "cl-earbuds-09",
      name: "Studio Wireless Headphones",
      category: "Tech Essentials",
      price: 3499,
      originalPrice: 4199,
      rating: 4.7,
      reviews: 94,
      popularity: 91,
      isNew: false,
      collections: ["best-seller", "trending"],
      badge: "Popular",
      variants: ["Charcoal", "Warm White"],
      image: "assets/prod-earbuds.jpg",
      description: "Lightweight over-ear wireless headphones with 35-hour battery life and clear voice pickup."
    },
    {
      id: "cl-lamp-10",
      name: "Architectural Desk Lamp",
      category: "Workspace",
      price: 2699,
      originalPrice: 3199,
      rating: 4.8,
      reviews: 48,
      popularity: 86,
      isNew: true,
      collections: ["new-arrival"],
      badge: "New",
      variants: ["Matte Black", "Brushed Brass"],
      image: "assets/prod-lamp.jpg",
      description: "Stepless warm-to-neutral LED task lamp with an articulated arm and weighted base."
    },
    {
      id: "cl-vase-11",
      name: "Matte Porcelain Vase",
      category: "Home & Living",
      price: 1299,
      originalPrice: null,
      rating: 4.4,
      reviews: 39,
      popularity: 79,
      isNew: false,
      collections: ["best-seller"],
      badge: null,
      variants: ["Chalk White", "Clay"],
      image: "assets/prod-vase.jpg",
      description: "Sculptural unglazed stoneware vessel suited for dried botanicals or fresh stems."
    },
    {
      id: "cl-watch-12",
      name: "Minimalist Field Watch",
      category: "Travel Essentials",
      price: 3299,
      originalPrice: 3899,
      rating: 4.9,
      reviews: 108,
      popularity: 94,
      isNew: false,
      collections: ["best-seller"],
      badge: "Best Seller",
      variants: ["Brushed Steel / Tan", "Matte Black"],
      image: "assets/prod-watch.jpg",
      description: "Clean sapphire-crystal dial with Japanese quartz movement and quick-release leather strap."
    }
  ];

  const inrFormatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  });

  const state = {
    category: "All Products",
    search: "",
    priceRange: "all",
    minRating: 0,
    sortBy: "featured",
    cart: [],
    wishlist: [],
    recentlyViewed: [],
    quickViewId: null,
    quickViewQty: 1,
    quickViewVariant: "",
    checkoutStep: 1,
    announcementIndex: 0
  };

  // DOM References
  const announcementText = document.getElementById("announcement-text");
  const categoryTilesGrid = document.getElementById("category-tiles-grid");
  const bestSellersGrid = document.getElementById("best-sellers-grid");
  const newArrivalsGrid = document.getElementById("new-arrivals-grid");
  const trendingGrid = document.getElementById("trending-grid");
  const recentlyViewedSection = document.getElementById("recently-viewed-section");
  const recentlyViewedGrid = document.getElementById("recently-viewed-grid");
  const productGrid = document.getElementById("product-grid");
  const catalogCountEl = document.getElementById("catalog-count");
  const emptyCatalogState = document.getElementById("empty-catalog-state");
  const categoryPills = document.getElementById("category-pills");
  const searchInput = document.getElementById("product-search");
  const clearSearchBtn = document.getElementById("clear-search-btn");
  const searchSuggestions = document.getElementById("search-suggestions");
  const priceFilter = document.getElementById("price-filter");
  const ratingFilter = document.getElementById("rating-filter");
  const sortSelect = document.getElementById("sort-select");
  const clearFiltersBtn = document.getElementById("clear-filters-btn");
  const resetEmptyBtn = document.getElementById("reset-empty-btn");

  const navSearchBtn = document.getElementById("nav-search-btn");
  const navAccountBtn = document.getElementById("nav-account-btn");
  const openWishlistBtn = document.getElementById("open-wishlist-btn");
  const openCartBtn = document.getElementById("open-cart-btn");
  const wishlistCountBadge = document.getElementById("wishlist-count-badge");
  const cartCountBadge = document.getElementById("cart-count-badge");
  const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  // Wishlist Drawer
  const wishlistBackdrop = document.getElementById("wishlist-backdrop");
  const wishlistDrawer = document.getElementById("wishlist-drawer");
  const closeWishlistBtn = document.getElementById("close-wishlist-btn");
  const wishlistDrawerCount = document.getElementById("wishlist-drawer-count");
  const wishlistItemsList = document.getElementById("wishlist-items-list");
  const emptyWishlistState = document.getElementById("empty-wishlist-state");
  const wishlistBrowseBtn = document.getElementById("wishlist-browse-btn");

  // Cart Drawer
  const cartBackdrop = document.getElementById("cart-backdrop");
  const cartDrawer = document.getElementById("cart-drawer");
  const closeCartBtn = document.getElementById("close-cart-btn");
  const clearCartBtn = document.getElementById("clear-cart-btn");
  const drawerItemCount = document.getElementById("drawer-item-count");
  const cartItemsList = document.getElementById("cart-items-list");
  const emptyCartState = document.getElementById("empty-cart-state");
  const continueShoppingBtn = document.getElementById("continue-shopping-btn");
  const cartSubtotalEl = document.getElementById("cart-subtotal");
  const cartSavingsEl = document.getElementById("cart-savings");
  const cartShippingEl = document.getElementById("cart-shipping");
  const cartTotalEl = document.getElementById("cart-total");
  const openCheckoutBtn = document.getElementById("open-checkout-btn");

  // Quick View Modal
  const quickviewBackdrop = document.getElementById("quickview-backdrop");
  const quickviewModal = document.getElementById("quickview-modal");
  const closeQvBtn = document.getElementById("close-qv-btn");
  const qvImage = document.getElementById("qv-image");
  const qvCategory = document.getElementById("qv-category");
  const qvName = document.getElementById("qv-name");
  const qvRating = document.getElementById("qv-rating");
  const qvPrice = document.getElementById("qv-price");
  const qvOriginalPrice = document.getElementById("qv-original-price");
  const qvDiscount = document.getElementById("qv-discount");
  const qvDesc = document.getElementById("qv-desc");
  const qvVariantsWrap = document.getElementById("qv-variants-wrap");
  const qvVariantsList = document.getElementById("qv-variants-list");
  const qvQtyDec = document.getElementById("qv-qty-dec");
  const qvQtyInc = document.getElementById("qv-qty-inc");
  const qvQtyVal = document.getElementById("qv-qty-val");
  const qvAddBtn = document.getElementById("qv-add-btn");
  const qvBuyBtn = document.getElementById("qv-buy-btn");
  const qvRelatedWrap = document.getElementById("qv-related-wrap");
  const qvRelatedGrid = document.getElementById("qv-related-grid");

  // Checkout Modal
  const checkoutBackdrop = document.getElementById("checkout-backdrop");
  const checkoutModal = document.getElementById("checkout-modal");
  const closeCheckoutBtn = document.getElementById("close-checkout-btn");
  const checkoutStepsBar = document.getElementById("checkout-steps-bar");
  const checkoutForm = document.getElementById("checkout-form");
  const checkoutConfirmation = document.getElementById("checkout-confirmation");
  const checkoutSummaryList = document.getElementById("checkout-summary-list");
  const coSubtotalEl = document.getElementById("co-subtotal");
  const coShippingEl = document.getElementById("co-shipping");
  const coTotalEl = document.getElementById("co-total");
  const orderRefCodeEl = document.getElementById("order-ref-code");
  const confirmationCustomerNote = document.getElementById("confirmation-customer-note");

  // Info Modal & Newsletter
  const infoBackdrop = document.getElementById("info-backdrop");
  const infoModal = document.getElementById("info-modal");
  const infoModalTitle = document.getElementById("info-modal-title");
  const infoModalText = document.getElementById("info-modal-text");
  const closeInfoBtn = document.getElementById("close-info-btn");
  const okInfoBtn = document.getElementById("ok-info-btn");
  const newsletterForm = document.getElementById("newsletter-form");
  const newsletterEmail = document.getElementById("newsletter-email");
  const newsletterFeedback = document.getElementById("newsletter-feedback");
  const toastContainer = document.getElementById("toast-container");
  const srAnnouncer = document.getElementById("sr-announcer");
  const currentYearEl = document.getElementById("current-year");

  // --- Helpers ---

  function formatINR(amount) {
    return inrFormatter.format(amount);
  }

  function getDiscountPercent(product) {
    if (!product.originalPrice || product.originalPrice <= product.price) return 0;
    return Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
  }

  function getProductById(id) {
    return PRODUCTS.find((p) => p.id === id) || null;
  }

  function announce(msg) {
    if (!srAnnouncer) return;
    srAnnouncer.textContent = "";
    window.requestAnimationFrame(() => {
      srAnnouncer.textContent = msg;
    });
  }

  function showToast(message) {
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = message;
    toastContainer.appendChild(el);
    window.setTimeout(() => {
      el.remove();
    }, 2600);
  }

  // --- Storage ---

  function loadJsonArray(key, validator) {
    try {
      const raw = window.localStorage.getItem(key);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(validator);
    } catch (_err) {
      return [];
    }
  }

  function saveStorage(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (_err) {
      // Ignore storage errors in restricted contexts
    }
  }

  // --- Product Card Rendering ---

  function createProductCard(product) {
    const card = document.createElement("article");
    card.className = "product-card";
    card.dataset.productId = product.id;

    const discount = getDiscountPercent(product);
    const isSaved = state.wishlist.includes(product.id);

    const media = document.createElement("div");
    media.className = "product-media";

    const img = document.createElement("img");
    img.src = product.image;
    img.alt = product.name;
    img.loading = "lazy";
    media.appendChild(img);

    const badges = document.createElement("div");
    badges.className = "product-badges";
    if (product.badge) {
      const b = document.createElement("span");
      b.className = "product-badge";
      b.textContent = product.badge;
      badges.appendChild(b);
    }
    if (discount > 0) {
      const d = document.createElement("span");
      d.className = "product-badge badge-discount";
      d.textContent = `-${discount}%`;
      badges.appendChild(d);
    }
    if (badges.children.length > 0) {
      media.appendChild(badges);
    }

    const wishBtn = document.createElement("button");
    wishBtn.type = "button";
    wishBtn.className = `wishlist-card-btn${isSaved ? " is-saved" : ""}`;
    wishBtn.setAttribute("aria-pressed", String(isSaved));
    wishBtn.setAttribute("aria-label", isSaved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`);
    wishBtn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></svg>`;
    wishBtn.addEventListener("click", () => toggleWishlist(product.id));
    media.appendChild(wishBtn);

    const body = document.createElement("div");
    body.className = "product-body";

    const cat = document.createElement("p");
    cat.className = "product-category";
    cat.textContent = product.category;

    const title = document.createElement("h3");
    title.className = "product-name";
    title.textContent = product.name;

    const rating = document.createElement("p");
    rating.className = "product-rating";
    rating.innerHTML = `<span class="star" aria-hidden="true">★</span> ${product.rating.toFixed(1)} (${product.reviews})`;

    const priceRow = document.createElement("div");
    priceRow.className = "product-price-row";
    const price = document.createElement("span");
    price.className = "product-price";
    price.textContent = formatINR(product.price);
    priceRow.appendChild(price);

    if (product.originalPrice) {
      const orig = document.createElement("span");
      orig.className = "price-original";
      orig.textContent = formatINR(product.originalPrice);
      priceRow.appendChild(orig);
    }

    const actions = document.createElement("div");
    actions.className = "product-actions";

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "btn btn-primary btn-sm add-to-cart-btn";
    addBtn.textContent = "Add to Cart";
    addBtn.setAttribute("aria-label", `Add ${product.name} to cart`);
    addBtn.addEventListener("click", () => addToCart(product.id, 1));

    const qvBtn = document.createElement("button");
    qvBtn.type = "button";
    qvBtn.className = "btn btn-outline btn-sm quick-view-btn";
    qvBtn.textContent = "Quick View";
    qvBtn.setAttribute("aria-label", `Quick view ${product.name}`);
    qvBtn.addEventListener("click", () => openQuickView(product.id));

    actions.append(addBtn, qvBtn);
    body.append(cat, title, rating, priceRow, actions);
    card.append(media, body);
    return card;
  }

  function renderGrid(container, list) {
    container.innerHTML = "";
    const fragment = document.createDocumentFragment();
    list.forEach((p) => fragment.appendChild(createProductCard(p)));
    container.appendChild(fragment);
  }

  // --- Filtering & Sorting ---

  function getFilteredCatalog() {
    const q = state.search.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      const catOk = state.category === "All Products" || p.category === state.category;
      const searchOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      const priceOk =
        state.priceRange === "all" ||
        (state.priceRange === "under-1000" && p.price < 1000) ||
        (state.priceRange === "1000-2000" && p.price >= 1000 && p.price <= 2000) ||
        (state.priceRange === "above-2000" && p.price > 2000);
      const ratingOk = p.rating >= state.minRating;
      return catOk && searchOk && priceOk && ratingOk;
    });

    if (state.sortBy === "price-asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (state.sortBy === "price-desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (state.sortBy === "popular") {
      list = [...list].sort((a, b) => b.popularity - a.popularity);
    } else if (state.sortBy === "newest") {
      list = [...list].sort((a, b) => Number(b.isNew) - Number(a.isNew));
    }
    return list;
  }

  function renderCatalog() {
    const filtered = getFilteredCatalog();
    catalogCountEl.textContent = `Showing ${filtered.length} of ${PRODUCTS.length} products`;
    if (filtered.length === 0) {
      productGrid.innerHTML = "";
      emptyCatalogState.hidden = false;
      return;
    }
    emptyCatalogState.hidden = true;
    renderGrid(productGrid, filtered);
  }

  function renderCategoryControls() {
    categoryTilesGrid.innerHTML = "";
    const tileFrag = document.createDocumentFragment();
    CATEGORIES.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "category-tile";
      btn.dataset.category = cat.name;
      btn.innerHTML = `
        <div class="category-tile-img"><img src="${cat.image}" alt="${cat.name}" loading="lazy" /></div>
        <span class="category-tile-label">${cat.name}</span>
      `;
      btn.addEventListener("click", () => {
        setCategory(cat.name);
        document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
      });
      tileFrag.appendChild(btn);
    });
    categoryTilesGrid.appendChild(tileFrag);

    const allNames = ["All Products", ...CATEGORIES.map((c) => c.name)];
    categoryPills.innerHTML = "";
    const pillFrag = document.createDocumentFragment();
    allNames.forEach((name) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `category-btn${state.category === name ? " is-active" : ""}`;
      btn.dataset.category = name;
      btn.setAttribute("aria-pressed", String(state.category === name));
      btn.textContent = name;
      btn.addEventListener("click", () => setCategory(name));
      pillFrag.appendChild(btn);
    });
    categoryPills.appendChild(pillFrag);
  }

  function setCategory(catName) {
    state.category = catName;
    Array.from(categoryPills.querySelectorAll(".category-btn")).forEach((btn) => {
      const active = btn.dataset.category === catName;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    renderCatalog();
  }

  function clearAllFilters() {
    state.category = "All Products";
    state.search = "";
    state.priceRange = "all";
    state.minRating = 0;
    state.sortBy = "featured";

    searchInput.value = "";
    clearSearchBtn.hidden = true;
    searchSuggestions.hidden = true;
    priceFilter.value = "all";
    ratingFilter.value = "0";
    sortSelect.value = "featured";
    setCategory("All Products");
  }

  function renderShowcases() {
    renderGrid(
      bestSellersGrid,
      PRODUCTS.filter((p) => p.collections.includes("best-seller")).slice(0, 8)
    );
    renderGrid(
      newArrivalsGrid,
      PRODUCTS.filter((p) => p.collections.includes("new-arrival"))
    );
    renderGrid(
      trendingGrid,
      PRODUCTS.filter((p) => p.collections.includes("trending"))
    );
    renderRecentlyViewed();
  }

  function renderRecentlyViewed() {
    const items = state.recentlyViewed.map(getProductById).filter(Boolean);
    if (items.length === 0) {
      recentlyViewedSection.hidden = true;
      return;
    }
    recentlyViewedSection.hidden = false;
    renderGrid(recentlyViewedGrid, items);
  }

  // --- Wishlist ---

  function toggleWishlist(productId) {
    const product = getProductById(productId);
    if (!product) return;

    if (state.wishlist.includes(productId)) {
      state.wishlist = state.wishlist.filter((id) => id !== productId);
      showToast(`Removed ${product.name} from wishlist`);
    } else {
      state.wishlist = [productId, ...state.wishlist];
      showToast(`Saved ${product.name} to wishlist`);
    }

    saveStorage(WISHLIST_KEY, state.wishlist);
    renderWishlist();
    renderShowcases();
    renderCatalog();
  }

  function renderWishlist() {
    const count = state.wishlist.length;
    wishlistCountBadge.textContent = String(count);
    wishlistDrawerCount.textContent = String(count);
    openWishlistBtn.setAttribute("aria-label", `Open wishlist, ${count} ${count === 1 ? "item" : "items"}`);

    wishlistItemsList.innerHTML = "";
    if (count === 0) {
      emptyWishlistState.hidden = false;
      return;
    }

    emptyWishlistState.hidden = true;
    const frag = document.createDocumentFragment();
    state.wishlist.forEach((id) => {
      const p = getProductById(id);
      if (!p) return;

      const li = document.createElement("li");
      li.className = "drawer-item";
      li.dataset.productId = p.id;
      li.innerHTML = `
        <img class="drawer-item-img" src="${p.image}" alt="${p.name}" />
        <div class="drawer-item-info">
          <p class="drawer-item-name">${p.name}</p>
          <p class="drawer-item-price">${formatINR(p.price)}</p>
          <div class="drawer-item-controls">
            <button type="button" class="btn btn-primary btn-sm move-to-cart-btn">Move to Cart</button>
            <button type="button" class="remove-item-btn remove-wish-btn">Remove</button>
          </div>
        </div>
      `;
      li.querySelector(".move-to-cart-btn").addEventListener("click", () => {
        addToCart(p.id, 1);
        state.wishlist = state.wishlist.filter((wid) => wid !== p.id);
        saveStorage(WISHLIST_KEY, state.wishlist);
        renderWishlist();
        renderShowcases();
        renderCatalog();
      });
      li.querySelector(".remove-wish-btn").addEventListener("click", () => toggleWishlist(p.id));
      frag.appendChild(li);
    });
    wishlistItemsList.appendChild(frag);
  }

  // --- Cart ---

  function getCartMetrics() {
    let count = 0;
    let subtotal = 0;
    let savings = 0;

    state.cart.forEach((entry) => {
      const p = getProductById(entry.id);
      if (!p) return;
      count += entry.quantity;
      subtotal += p.price * entry.quantity;
      if (p.originalPrice && p.originalPrice > p.price) {
        savings += (p.originalPrice - p.price) * entry.quantity;
      }
    });

    const shipping = count === 0 ? 0 : subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
    const total = subtotal + shipping;
    return { count, subtotal, savings, shipping, total };
  }

  function addToCart(productId, qty = 1, variant = "") {
    const p = getProductById(productId);
    if (!p) return;
    const chosenVariant = variant || (p.variants && p.variants[0]) || "";
    const existing = state.cart.find((item) => item.id === productId && (item.variant || "") === chosenVariant);

    if (existing) {
      existing.quantity += qty;
    } else {
      state.cart.push({ id: productId, quantity: qty, variant: chosenVariant });
    }

    saveStorage(CART_KEY, state.cart);
    renderCart();
    showToast(`Added ${p.name} to cart`);
    announce(`Added ${p.name} to cart`);
  }

  function updateCartQty(productId, variant, delta) {
    const existing = state.cart.find((item) => item.id === productId && (item.variant || "") === (variant || ""));
    if (!existing) return;
    const next = existing.quantity + delta;
    if (next <= 0) {
      removeCartItem(productId, variant);
      return;
    }
    existing.quantity = next;
    saveStorage(CART_KEY, state.cart);
    renderCart();
  }

  function removeCartItem(productId, variant) {
    state.cart = state.cart.filter((item) => !(item.id === productId && (item.variant || "") === (variant || "")));
    saveStorage(CART_KEY, state.cart);
    renderCart();
  }

  function clearCart() {
    state.cart = [];
    saveStorage(CART_KEY, state.cart);
    renderCart();
  }

  function renderCart() {
    const { count, subtotal, savings, shipping, total } = getCartMetrics();
    cartCountBadge.textContent = String(count);
    drawerItemCount.textContent = String(count);
    openCartBtn.setAttribute("aria-label", `Open shopping cart, ${count} ${count === 1 ? "item" : "items"}`);

    cartSubtotalEl.textContent = formatINR(subtotal);
    cartSavingsEl.textContent = savings > 0 ? `−${formatINR(savings)}` : formatINR(0);
    cartShippingEl.textContent = count === 0 ? formatINR(0) : shipping === 0 ? "Free" : formatINR(shipping);
    cartTotalEl.textContent = formatINR(total);

    cartItemsList.innerHTML = "";
    if (count === 0) {
      emptyCartState.hidden = false;
      clearCartBtn.hidden = true;
      openCheckoutBtn.disabled = true;
      return;
    }

    emptyCartState.hidden = true;
    clearCartBtn.hidden = false;
    openCheckoutBtn.disabled = false;

    const frag = document.createDocumentFragment();
    state.cart.forEach((entry) => {
      const p = getProductById(entry.id);
      if (!p) return;

      const li = document.createElement("li");
      li.className = "drawer-item";
      li.dataset.productId = p.id;
      li.innerHTML = `
        <img class="drawer-item-img" src="${p.image}" alt="${p.name}" />
        <div class="drawer-item-info">
          <p class="drawer-item-name">${p.name}${entry.variant ? ` (${entry.variant})` : ""}</p>
          <p class="drawer-item-price">${formatINR(p.price)} × ${entry.quantity} = ${formatINR(p.price * entry.quantity)}</p>
          <div class="drawer-item-controls">
            <div class="qty-group">
              <button type="button" class="qty-btn qty-dec-btn" aria-label="Decrease quantity of ${p.name}">−</button>
              <span class="qty-value">${entry.quantity}</span>
              <button type="button" class="qty-btn qty-inc-btn" aria-label="Increase quantity of ${p.name}">+</button>
            </div>
            <button type="button" class="remove-item-btn">Remove</button>
          </div>
        </div>
      `;
      li.querySelector(".qty-dec-btn").addEventListener("click", () => updateCartQty(p.id, entry.variant, -1));
      li.querySelector(".qty-inc-btn").addEventListener("click", () => updateCartQty(p.id, entry.variant, 1));
      li.querySelector(".remove-item-btn").addEventListener("click", () => removeCartItem(p.id, entry.variant));
      frag.appendChild(li);
    });
    cartItemsList.appendChild(frag);
  }

  // --- Quick View Modal ---

  function openQuickView(productId) {
    const p = getProductById(productId);
    if (!p) return;

    state.quickViewId = p.id;
    state.quickViewQty = 1;
    state.quickViewVariant = p.variants?.[0] || "";

    // Record recently viewed
    state.recentlyViewed = [p.id, ...state.recentlyViewed.filter((id) => id !== p.id)].slice(0, 4);
    saveStorage(RECENT_KEY, state.recentlyViewed);
    renderRecentlyViewed();

    qvImage.src = p.image;
    qvImage.alt = p.name;
    qvCategory.textContent = p.category;
    qvName.textContent = p.name;
    qvRating.textContent = `★ ${p.rating.toFixed(1)} · ${p.reviews} sample reviews`;
    qvPrice.textContent = formatINR(p.price);

    const discount = getDiscountPercent(p);
    if (discount > 0) {
      qvOriginalPrice.textContent = formatINR(p.originalPrice);
      qvOriginalPrice.hidden = false;
      qvDiscount.textContent = `Save ${discount}%`;
      qvDiscount.hidden = false;
    } else {
      qvOriginalPrice.hidden = true;
      qvDiscount.hidden = true;
    }

    qvDesc.textContent = p.description;
    qvQtyVal.textContent = "1";

    qvVariantsList.innerHTML = "";
    if (p.variants && p.variants.length > 0) {
      qvVariantsWrap.hidden = false;
      p.variants.forEach((v) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `variant-pill${v === state.quickViewVariant ? " is-active" : ""}`;
        btn.textContent = v;
        btn.addEventListener("click", () => {
          state.quickViewVariant = v;
          Array.from(qvVariantsList.querySelectorAll(".variant-pill")).forEach((b) =>
            b.classList.toggle("is-active", b.textContent === v)
          );
        });
        qvVariantsList.appendChild(btn);
      });
    } else {
      qvVariantsWrap.hidden = true;
    }

    // Related products
    const related = PRODUCTS.filter((item) => item.id !== p.id && item.category === p.category).slice(0, 3);
    qvRelatedGrid.innerHTML = "";
    if (related.length > 0) {
      qvRelatedWrap.hidden = false;
      related.forEach((rel) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "related-card";
        btn.innerHTML = `
          <img src="${rel.image}" alt="${rel.name}" />
          <div class="related-card-info"><strong>${rel.name}</strong><span>${formatINR(rel.price)}</span></div>
        `;
        btn.addEventListener("click", () => openQuickView(rel.id));
        qvRelatedGrid.appendChild(btn);
      });
    } else {
      qvRelatedWrap.hidden = true;
    }

    quickviewBackdrop.hidden = false;
    quickviewModal.hidden = false;
    document.body.classList.add("has-overlay");
    closeQvBtn.focus();
  }

  function closeQuickView() {
    quickviewBackdrop.hidden = true;
    quickviewModal.hidden = true;
    syncOverlayBodyClass();
  }

  // --- Overlays & Drawers ---

  function syncOverlayBodyClass() {
    const anyOpen =
      !cartDrawer.hidden || !wishlistDrawer.hidden || !quickviewModal.hidden || !checkoutModal.hidden || !infoModal.hidden;
    document.body.classList.toggle("has-overlay", anyOpen);
  }

  function openCartDrawer() {
    closeWishlistDrawer();
    cartBackdrop.hidden = false;
    cartDrawer.hidden = false;
    syncOverlayBodyClass();
    closeCartBtn.focus();
  }

  function closeCartDrawer() {
    cartBackdrop.hidden = true;
    cartDrawer.hidden = true;
    syncOverlayBodyClass();
  }

  function openWishlistDrawer() {
    closeCartDrawer();
    wishlistBackdrop.hidden = false;
    wishlistDrawer.hidden = false;
    syncOverlayBodyClass();
    closeWishlistBtn.focus();
  }

  function closeWishlistDrawer() {
    wishlistBackdrop.hidden = true;
    wishlistDrawer.hidden = true;
    syncOverlayBodyClass();
  }

  // --- Multi-Step Checkout ---

  function setCheckoutStep(step) {
    state.checkoutStep = step;
    Array.from(checkoutForm.querySelectorAll(".checkout-step")).forEach((el) => {
      el.hidden = Number(el.dataset.step) !== step;
    });
    Array.from(checkoutStepsBar.querySelectorAll(".step-pill")).forEach((el) => {
      el.classList.toggle("is-active", Number(el.dataset.step) === step);
    });
  }

  function openCheckoutModal() {
    if (state.cart.length === 0) return;
    closeCartDrawer();

    const { subtotal, shipping, total } = getCartMetrics();
    checkoutSummaryList.innerHTML = "";
    state.cart.forEach((entry) => {
      const p = getProductById(entry.id);
      if (!p) return;
      const li = document.createElement("li");
      li.innerHTML = `<span>${p.name} × ${entry.quantity}</span><span>${formatINR(p.price * entry.quantity)}</span>`;
      checkoutSummaryList.appendChild(li);
    });
    coSubtotalEl.textContent = formatINR(subtotal);
    coShippingEl.textContent = shipping === 0 ? "Free" : formatINR(shipping);
    coTotalEl.textContent = formatINR(total);

    checkoutForm.hidden = false;
    checkoutStepsBar.hidden = false;
    checkoutConfirmation.hidden = true;
    setCheckoutStep(1);

    checkoutBackdrop.hidden = false;
    checkoutModal.hidden = false;
    syncOverlayBodyClass();
    document.getElementById("co-name").focus();
  }

  function closeCheckoutModal() {
    checkoutBackdrop.hidden = true;
    checkoutModal.hidden = true;
    syncOverlayBodyClass();
  }

  function validateStep1() {
    const nameEl = document.getElementById("co-name");
    const emailEl = document.getElementById("co-email");
    const phoneEl = document.getElementById("co-phone");
    const nameErr = document.getElementById("co-name-err");
    const emailErr = document.getElementById("co-email-err");
    const phoneErr = document.getElementById("co-phone-err");

    [nameErr, emailErr, phoneErr].forEach((e) => (e.textContent = ""));
    [nameEl, emailEl, phoneEl].forEach((i) => i.removeAttribute("aria-invalid"));

    let ok = true;
    if (!nameEl.value.trim()) {
      nameErr.textContent = "Please enter your full name.";
      nameEl.setAttribute("aria-invalid", "true");
      ok = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value.trim())) {
      emailErr.textContent = "Please enter a valid email address.";
      emailEl.setAttribute("aria-invalid", "true");
      ok = false;
    }
    if (phoneEl.value.replace(/\D/g, "").length < 10) {
      phoneErr.textContent = "Please enter a valid 10-digit phone number.";
      phoneEl.setAttribute("aria-invalid", "true");
      ok = false;
    }
    return ok;
  }

  function validateStep2() {
    const addrEl = document.getElementById("co-address");
    const cityEl = document.getElementById("co-city");
    const postalEl = document.getElementById("co-postal");
    const addrErr = document.getElementById("co-address-err");
    const cityErr = document.getElementById("co-city-err");
    const postalErr = document.getElementById("co-postal-err");

    [addrErr, cityErr, postalErr].forEach((e) => (e.textContent = ""));
    [addrEl, cityEl, postalEl].forEach((i) => i.removeAttribute("aria-invalid"));

    let ok = true;
    if (!addrEl.value.trim()) {
      addrErr.textContent = "Please enter your street address.";
      addrEl.setAttribute("aria-invalid", "true");
      ok = false;
    }
    if (!cityEl.value.trim()) {
      cityErr.textContent = "Please enter your city.";
      cityEl.setAttribute("aria-invalid", "true");
      ok = false;
    }
    if (!/^[a-zA-Z0-9\s-]{4,10}$/.test(postalEl.value.trim())) {
      postalErr.textContent = "Please enter a valid postal code.";
      postalEl.setAttribute("aria-invalid", "true");
      ok = false;
    }
    return ok;
  }

  // --- Info Modal ---

  function openInfoModal(title, text) {
    infoModalTitle.textContent = title;
    infoModalText.textContent = text;
    infoBackdrop.hidden = false;
    infoModal.hidden = false;
    syncOverlayBodyClass();
    closeInfoBtn.focus();
  }

  function closeInfoModal() {
    infoBackdrop.hidden = true;
    infoModal.hidden = true;
    syncOverlayBodyClass();
  }

  // --- Initialization ---

  function init() {
    if (currentYearEl) {
      currentYearEl.textContent = String(new Date().getFullYear());
    }

    state.cart = loadJsonArray(
      CART_KEY,
      (e) => e && typeof e.id === "string" && Number.isInteger(e.quantity) && e.quantity > 0 && getProductById(e.id) !== null
    );
    state.wishlist = loadJsonArray(WISHLIST_KEY, (id) => typeof id === "string" && getProductById(id) !== null);
    state.recentlyViewed = loadJsonArray(RECENT_KEY, (id) => typeof id === "string" && getProductById(id) !== null);

    renderCategoryControls();
    renderShowcases();
    renderCatalog();
    renderWishlist();
    renderCart();

    // Rotate announcement every 5s
    window.setInterval(() => {
      state.announcementIndex = (state.announcementIndex + 1) % ANNOUNCEMENTS.length;
      if (announcementText) {
        announcementText.textContent = ANNOUNCEMENTS[state.announcementIndex];
      }
    }, 5000);

    // Search & Filters
    searchInput.addEventListener("input", () => {
      state.search = searchInput.value;
      clearSearchBtn.hidden = searchInput.value.length === 0;
      renderCatalog();

      const q = searchInput.value.trim().toLowerCase();
      searchSuggestions.innerHTML = "";
      if (!q) {
        searchSuggestions.hidden = true;
        return;
      }
      const matches = PRODUCTS.filter((p) => p.name.toLowerCase().includes(q)).slice(0, 5);
      if (matches.length === 0) {
        searchSuggestions.hidden = true;
        return;
      }
      matches.forEach((m) => {
        const li = document.createElement("li");
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "suggestion-item";
        btn.innerHTML = `<span>${m.name}</span><span>${formatINR(m.price)}</span>`;
        btn.addEventListener("click", () => {
          searchInput.value = m.name;
          state.search = m.name;
          searchSuggestions.hidden = true;
          clearSearchBtn.hidden = false;
          renderCatalog();
        });
        li.appendChild(btn);
        searchSuggestions.appendChild(li);
      });
      searchSuggestions.hidden = false;
    });

    document.addEventListener("click", (e) => {
      if (!searchInput.contains(e.target) && !searchSuggestions.contains(e.target)) {
        searchSuggestions.hidden = true;
      }
    });

    clearSearchBtn.addEventListener("click", () => {
      searchInput.value = "";
      state.search = "";
      clearSearchBtn.hidden = true;
      searchSuggestions.hidden = true;
      renderCatalog();
    });

    priceFilter.addEventListener("change", () => {
      state.priceRange = priceFilter.value;
      renderCatalog();
    });

    ratingFilter.addEventListener("change", () => {
      state.minRating = Number(ratingFilter.value);
      renderCatalog();
    });

    sortSelect.addEventListener("change", () => {
      state.sortBy = sortSelect.value;
      renderCatalog();
    });

    clearFiltersBtn.addEventListener("click", clearAllFilters);
    resetEmptyBtn.addEventListener("click", clearAllFilters);

    document.getElementById("promo-shop-btn").addEventListener("click", () => {
      setCategory("Workspace");
      document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
    });

    document.getElementById("view-bestsellers-btn").addEventListener("click", () => {
      sortSelect.value = "popular";
      state.sortBy = "popular";
      renderCatalog();
      document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
    });

    navSearchBtn.addEventListener("click", () => {
      document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
      searchInput.focus();
    });

    navAccountBtn.addEventListener("click", () => {
      openInfoModal("Account Preview (Demo)", "Account sign-in and order history are simulated in this frontend-only storefront.");
    });

    Array.from(document.querySelectorAll(".footer-demo-btn")).forEach((btn) => {
      btn.addEventListener("click", () => {
        const topic = btn.dataset.info || "Information";
        openInfoModal(`${topic}`, `${topic} is a frontend demonstration placeholder. No external page is loaded.`);
      });
    });

    closeInfoBtn.addEventListener("click", closeInfoModal);
    okInfoBtn.addEventListener("click", closeInfoModal);
    infoBackdrop.addEventListener("click", closeInfoModal);

    // Drawers
    openWishlistBtn.addEventListener("click", openWishlistDrawer);
    closeWishlistBtn.addEventListener("click", closeWishlistDrawer);
    wishlistBackdrop.addEventListener("click", closeWishlistDrawer);
    wishlistBrowseBtn.addEventListener("click", closeWishlistDrawer);

    openCartBtn.addEventListener("click", openCartDrawer);
    closeCartBtn.addEventListener("click", closeCartDrawer);
    cartBackdrop.addEventListener("click", closeCartDrawer);
    continueShoppingBtn.addEventListener("click", closeCartDrawer);
    clearCartBtn.addEventListener("click", clearCart);

    // Quick View
    closeQvBtn.addEventListener("click", closeQuickView);
    quickviewBackdrop.addEventListener("click", closeQuickView);
    qvQtyDec.addEventListener("click", () => {
      if (state.quickViewQty > 1) {
        state.quickViewQty -= 1;
        qvQtyVal.textContent = String(state.quickViewQty);
      }
    });
    qvQtyInc.addEventListener("click", () => {
      state.quickViewQty += 1;
      qvQtyVal.textContent = String(state.quickViewQty);
    });
    qvAddBtn.addEventListener("click", () => {
      if (!state.quickViewId) return;
      addToCart(state.quickViewId, state.quickViewQty, state.quickViewVariant);
      closeQuickView();
    });
    qvBuyBtn.addEventListener("click", () => {
      if (!state.quickViewId) return;
      addToCart(state.quickViewId, state.quickViewQty, state.quickViewVariant);
      closeQuickView();
      openCheckoutModal();
    });

    // Checkout
    openCheckoutBtn.addEventListener("click", openCheckoutModal);
    closeCheckoutBtn.addEventListener("click", closeCheckoutModal);
    checkoutBackdrop.addEventListener("click", closeCheckoutModal);
    document.getElementById("co-next-1").addEventListener("click", () => {
      if (validateStep1()) setCheckoutStep(2);
    });
    document.getElementById("co-back-2").addEventListener("click", () => setCheckoutStep(1));
    document.getElementById("co-next-2").addEventListener("click", () => {
      if (validateStep2()) setCheckoutStep(3);
    });
    document.getElementById("co-back-3").addEventListener("click", () => setCheckoutStep(2));

    checkoutForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("co-name").value.trim();
      const payment = checkoutForm.querySelector('input[name="demoPayment"]:checked')?.value || "Demo";
      const refCode = `CL-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

      orderRefCodeEl.textContent = refCode;
      confirmationCustomerNote.textContent = `Demo order recorded for ${name} via ${payment}. Your cart has been cleared.`;

      clearCart();
      checkoutForm.reset();
      checkoutForm.hidden = true;
      checkoutStepsBar.hidden = true;
      checkoutConfirmation.hidden = false;
      document.getElementById("confirmation-done-btn").focus();
      announce("Demo order placed successfully. No payment was processed.");
    });

    document.getElementById("confirmation-done-btn").addEventListener("click", closeCheckoutModal);

    // Newsletter
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = newsletterEmail.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        newsletterFeedback.textContent = "Please enter a valid email address.";
        newsletterFeedback.classList.add("is-error");
        return;
      }
      newsletterFeedback.classList.remove("is-error");
      newsletterFeedback.textContent = "Subscribed (Frontend Demo). No real emails will be sent.";
      newsletterEmail.value = "";
      showToast("Newsletter demo subscription confirmed");
    });

    // Mobile Menu & Escape Key
    mobileMenuToggle.addEventListener("click", () => {
      const open = mobileMenuToggle.getAttribute("aria-expanded") === "true";
      mobileMenu.hidden = open;
      mobileMenuToggle.setAttribute("aria-expanded", String(!open));
    });

    Array.from(document.querySelectorAll(".mobile-nav-link")).forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.hidden = true;
        mobileMenuToggle.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      if (!infoModal.hidden) closeInfoModal();
      else if (!checkoutModal.hidden) closeCheckoutModal();
      else if (!quickviewModal.hidden) closeQuickView();
      else if (!cartDrawer.hidden) closeCartDrawer();
      else if (!wishlistDrawer.hidden) closeWishlistDrawer();
      else if (!mobileMenu.hidden) {
        mobileMenu.hidden = true;
        mobileMenuToggle.setAttribute("aria-expanded", "false");
        mobileMenuToggle.focus();
      }
    });
  }

  init();
})();
