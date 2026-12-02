(() => {
  "use strict";

  const STORAGE_KEY = "cartlane_cart_v1";

  const PRODUCTS = [
    {
      id: "cl-tote-01",
      name: "Heavyweight Canvas Tote",
      category: "Accessories",
      price: 1299,
      description: "16 oz organic cotton carryall with reinforced webbing straps and interior key pocket.",
      image: "assets/p-tote.svg",
      badge: "Bestseller",
      availability: "In stock"
    },
    {
      id: "cl-mug-02",
      name: "Stoneware Desk Mug",
      category: "Home & Living",
      price: 699,
      description: "Matte-glazed 320 ml ceramic mug shaped for steady heat retention at your desk.",
      image: "assets/p-mug.svg",
      badge: null,
      availability: "In stock"
    },
    {
      id: "cl-tray-03",
      name: "Modular Desk Tray",
      category: "Home & Living",
      price: 1499,
      description: "Two-compartment organizer for pens, earbuds, and daily pocket essentials.",
      image: "assets/p-tray.svg",
      badge: "New",
      availability: "In stock"
    },
    {
      id: "cl-cable-04",
      name: "Braided USB-C Cable (1.5m)",
      category: "Tech Essentials",
      price: 599,
      description: "Durable woven nylon USB-C to USB-C cable supporting up to 100W power delivery.",
      image: "assets/p-cable.svg",
      badge: null,
      availability: "In stock"
    },
    {
      id: "cl-flask-05",
      name: "Insulated Steel Flask",
      category: "Lifestyle",
      price: 1199,
      description: "Double-wall 500 ml stainless steel bottle that keeps water cold for 18 hours.",
      image: "assets/p-flask.svg",
      badge: "Bestseller",
      availability: "In stock"
    },
    {
      id: "cl-notebook-06",
      name: "Linen Hardcover Notebook",
      category: "Lifestyle",
      price: 549,
      description: "Lay-flat A5 dot-grid notebook with 160 pages of 100 gsm acid-free paper.",
      image: "assets/p-notebook.svg",
      badge: "New",
      availability: "In stock"
    },
    {
      id: "cl-stand-07",
      name: "Anodized Laptop Stand",
      category: "Tech Essentials",
      price: 2199,
      description: "Ergonomic aluminum riser with silicone contact pads for 13 to 16-inch laptops.",
      image: "assets/p-stand.svg",
      badge: null,
      availability: "In stock"
    },
    {
      id: "cl-pouch-08",
      name: "Structured Tech Pouch",
      category: "Accessories",
      price: 1599,
      description: "Compact weather-resistant organizer for chargers, adapters, and SD cards.",
      image: "assets/p-pouch.svg",
      badge: null,
      availability: "In stock"
    }
  ];

  const inrFormatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  });

  const state = {
    selectedCategory: "All Products",
    searchQuery: "",
    cart: [], // Array<{ id: string, quantity: number }>
    lastFocusedElement: null
  };

  // DOM References
  const productGrid = document.getElementById("product-grid");
  const catalogCountEl = document.getElementById("catalog-count");
  const emptyCatalogState = document.getElementById("empty-catalog-state");
  const resetFiltersBtn = document.getElementById("reset-filters-btn");
  const categoryButtons = Array.from(document.querySelectorAll(".category-btn"));
  const footerCatLinks = Array.from(document.querySelectorAll(".footer-cat-link"));
  const searchInput = document.getElementById("product-search");
  const clearSearchBtn = document.getElementById("clear-search-btn");
  const navSearchBtn = document.getElementById("nav-search-btn");
  const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const mobileNavLinks = Array.from(document.querySelectorAll(".mobile-nav-link"));

  // Cart Drawer DOM
  const openCartBtn = document.getElementById("open-cart-btn");
  const closeCartBtn = document.getElementById("close-cart-btn");
  const cartDrawer = document.getElementById("cart-drawer");
  const cartBackdrop = document.getElementById("cart-backdrop");
  const cartCountBadge = document.getElementById("cart-count-badge");
  const drawerItemCount = document.getElementById("drawer-item-count");
  const cartItemsList = document.getElementById("cart-items-list");
  const emptyCartState = document.getElementById("empty-cart-state");
  const continueShoppingBtn = document.getElementById("continue-shopping-btn");
  const cartSubtotalEl = document.getElementById("cart-subtotal");
  const openCheckoutBtn = document.getElementById("open-checkout-btn");

  // Checkout Modal DOM
  const checkoutModal = document.getElementById("checkout-modal");
  const checkoutBackdrop = document.getElementById("checkout-backdrop");
  const closeCheckoutBtn = document.getElementById("close-checkout-btn");
  const checkoutContent = document.getElementById("checkout-content");
  const checkoutSummaryList = document.getElementById("checkout-summary-list");
  const checkoutSubtotalEl = document.getElementById("checkout-subtotal");
  const checkoutTotalEl = document.getElementById("checkout-total");
  const checkoutForm = document.getElementById("checkout-form");
  const customerNameInput = document.getElementById("customer-name");
  const customerEmailInput = document.getElementById("customer-email");
  const customerAddressInput = document.getElementById("customer-address");
  const nameErrorEl = document.getElementById("name-error");
  const emailErrorEl = document.getElementById("email-error");
  const addressErrorEl = document.getElementById("address-error");
  const checkoutConfirmation = document.getElementById("checkout-confirmation");
  const orderRefCodeEl = document.getElementById("order-ref-code");
  const confirmationCustomerNote = document.getElementById("confirmation-customer-note");
  const confirmationDoneBtn = document.getElementById("confirmation-done-btn");

  const currentYearEl = document.getElementById("current-year");
  const srAnnouncer = document.getElementById("sr-announcer");

  // --- Utilities ---

  function formatINR(amount) {
    return inrFormatter.format(amount);
  }

  function announce(message) {
    if (!srAnnouncer) return;
    srAnnouncer.textContent = "";
    window.requestAnimationFrame(() => {
      srAnnouncer.textContent = message;
    });
  }

  function getProductById(productId) {
    return PRODUCTS.find((p) => p.id === productId) || null;
  }

  // --- LocalStorage Cart Persistence ---

  function loadCart() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed
        .filter(
          (entry) =>
            entry &&
            typeof entry.id === "string" &&
            Number.isInteger(entry.quantity) &&
            entry.quantity > 0 &&
            getProductById(entry.id) !== null
        )
        .map((entry) => ({ id: entry.id, quantity: entry.quantity }));
    } catch (_err) {
      return [];
    }
  }

  function saveCart() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
    } catch (_err) {
      // Ignore storage quota or private browsing errors
    }
  }

  // --- Cart Calculations & State ---

  function getTotalItemCount() {
    return state.cart.reduce((sum, item) => sum + item.quantity, 0);
  }

  function getCartSubtotal() {
    return state.cart.reduce((sum, item) => {
      const product = getProductById(item.id);
      return product ? sum + product.price * item.quantity : sum;
    }, 0);
  }

  function addToCart(productId) {
    const product = getProductById(productId);
    if (!product) return;

    const existing = state.cart.find((item) => item.id === productId);
    if (existing) {
      existing.quantity += 1;
    } else {
      state.cart.push({ id: productId, quantity: 1 });
    }

    saveCart();
    renderCart();
    announce(`Added ${product.name} to cart. Cart now has ${getTotalItemCount()} items.`);
  }

  function updateCartQuantity(productId, delta) {
    const existing = state.cart.find((item) => item.id === productId);
    if (!existing) return;

    const nextQty = existing.quantity + delta;
    if (nextQty <= 0) {
      removeFromCart(productId);
      return;
    }

    existing.quantity = nextQty;
    saveCart();
    renderCart();
  }

  function removeFromCart(productId) {
    const product = getProductById(productId);
    state.cart = state.cart.filter((item) => item.id !== productId);
    saveCart();
    renderCart();
    if (product) {
      announce(`Removed ${product.name} from cart.`);
    }
  }

  // --- Catalog Filtering & Rendering ---

  function getFilteredProducts() {
    const q = state.searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        state.selectedCategory === "All Products" ||
        product.category === state.selectedCategory;
      const matchesSearch =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }

  function renderCatalog() {
    const filtered = getFilteredProducts();
    productGrid.innerHTML = "";

    catalogCountEl.textContent =
      filtered.length === PRODUCTS.length
        ? `Showing all ${PRODUCTS.length} products`
        : `Showing ${filtered.length} of ${PRODUCTS.length} products`;

    if (filtered.length === 0) {
      emptyCatalogState.hidden = false;
      return;
    }

    emptyCatalogState.hidden = true;
    const fragment = document.createDocumentFragment();

    filtered.forEach((product) => {
      const card = document.createElement("article");
      card.className = "product-card";
      card.dataset.productId = product.id;

      const media = document.createElement("div");
      media.className = "product-media";

      const img = document.createElement("img");
      img.src = product.image;
      img.alt = product.name;
      img.width = 400;
      img.height = 320;
      img.loading = "lazy";
      media.appendChild(img);

      if (product.badge) {
        const badge = document.createElement("span");
        badge.className = "product-badge";
        badge.textContent = product.badge;
        media.appendChild(badge);
      }

      const body = document.createElement("div");
      body.className = "product-body";

      const cat = document.createElement("span");
      cat.className = "product-category";
      cat.textContent = product.category;

      const title = document.createElement("h3");
      title.className = "product-name";
      title.textContent = product.name;

      const desc = document.createElement("p");
      desc.className = "product-desc";
      desc.textContent = product.description;

      const footer = document.createElement("div");
      footer.className = "product-footer";

      const price = document.createElement("span");
      price.className = "product-price";
      price.textContent = formatINR(product.price);

      const addBtn = document.createElement("button");
      addBtn.type = "button";
      addBtn.className = "btn btn-primary add-to-cart-btn";
      addBtn.textContent = "Add to Cart";
      addBtn.setAttribute("aria-label", `Add ${product.name} to cart`);
      addBtn.addEventListener("click", () => addToCart(product.id));

      footer.append(price, addBtn);
      body.append(cat, title, desc, footer);
      card.append(media, body);
      fragment.appendChild(card);
    });

    productGrid.appendChild(fragment);
  }

  function setCategory(category) {
    state.selectedCategory = category;
    categoryButtons.forEach((btn) => {
      const active = btn.dataset.category === category;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    renderCatalog();
  }

  // --- Cart Rendering & Drawer Controls ---

  function renderCart() {
    const totalCount = getTotalItemCount();
    const subtotal = getCartSubtotal();

    cartCountBadge.textContent = String(totalCount);
    drawerItemCount.textContent = String(totalCount);
    openCartBtn.setAttribute("aria-label", `Open shopping cart, ${totalCount} ${totalCount === 1 ? "item" : "items"}`);
    cartSubtotalEl.textContent = formatINR(subtotal);

    cartItemsList.innerHTML = "";
    if (state.cart.length === 0) {
      emptyCartState.hidden = false;
      openCheckoutBtn.disabled = true;
      return;
    }

    emptyCartState.hidden = true;
    openCheckoutBtn.disabled = false;

    const fragment = document.createDocumentFragment();
    state.cart.forEach((entry) => {
      const product = getProductById(entry.id);
      if (!product) return;

      const li = document.createElement("li");
      li.className = "cart-item";
      li.dataset.productId = product.id;

      const img = document.createElement("img");
      img.className = "cart-item-img";
      img.src = product.image;
      img.alt = product.name;

      const info = document.createElement("div");
      info.className = "cart-item-info";

      const nameEl = document.createElement("p");
      nameEl.className = "cart-item-name";
      nameEl.textContent = product.name;

      const priceEl = document.createElement("p");
      priceEl.className = "cart-item-price";
      priceEl.textContent = `${formatINR(product.price)} × ${entry.quantity} = ${formatINR(product.price * entry.quantity)}`;

      const controls = document.createElement("div");
      controls.className = "cart-item-controls";

      const qtyGroup = document.createElement("div");
      qtyGroup.className = "qty-group";

      const decBtn = document.createElement("button");
      decBtn.type = "button";
      decBtn.className = "qty-btn qty-dec-btn";
      decBtn.textContent = "−";
      decBtn.setAttribute("aria-label", `Decrease quantity of ${product.name}`);
      decBtn.addEventListener("click", () => updateCartQuantity(product.id, -1));

      const qtyVal = document.createElement("span");
      qtyVal.className = "qty-value";
      qtyVal.textContent = String(entry.quantity);

      const incBtn = document.createElement("button");
      incBtn.type = "button";
      incBtn.className = "qty-btn qty-inc-btn";
      incBtn.textContent = "+";
      incBtn.setAttribute("aria-label", `Increase quantity of ${product.name}`);
      incBtn.addEventListener("click", () => updateCartQuantity(product.id, 1));

      qtyGroup.append(decBtn, qtyVal, incBtn);

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "remove-item-btn";
      removeBtn.textContent = "Remove";
      removeBtn.setAttribute("aria-label", `Remove ${product.name} from cart`);
      removeBtn.addEventListener("click", () => removeFromCart(product.id));

      controls.append(qtyGroup, removeBtn);
      info.append(nameEl, priceEl, controls);
      li.append(img, info);
      fragment.appendChild(li);
    });

    cartItemsList.appendChild(fragment);
  }

  function openCartDrawer() {
    state.lastFocusedElement = document.activeElement;
    cartBackdrop.hidden = false;
    cartDrawer.hidden = false;
    document.body.classList.add("has-overlay");
    closeCartBtn.focus();
  }

  function closeCartDrawer() {
    cartBackdrop.hidden = true;
    cartDrawer.hidden = true;
    if (checkoutModal.hidden) {
      document.body.classList.remove("has-overlay");
    }
    if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
      state.lastFocusedElement.focus();
    }
  }

  // --- Checkout Modal ---

  function clearCheckoutErrors() {
    nameErrorEl.textContent = "";
    emailErrorEl.textContent = "";
    addressErrorEl.textContent = "";
    customerNameInput.removeAttribute("aria-invalid");
    customerEmailInput.removeAttribute("aria-invalid");
    customerAddressInput.removeAttribute("aria-invalid");
  }

  function openCheckoutModal() {
    if (state.cart.length === 0) return;

    cartBackdrop.hidden = true;
    cartDrawer.hidden = true;

    checkoutSummaryList.innerHTML = "";
    const fragment = document.createDocumentFragment();
    state.cart.forEach((entry) => {
      const product = getProductById(entry.id);
      if (!product) return;
      const li = document.createElement("li");
      const left = document.createElement("span");
      left.textContent = `${product.name} × ${entry.quantity}`;
      const right = document.createElement("span");
      right.textContent = formatINR(product.price * entry.quantity);
      li.append(left, right);
      fragment.appendChild(li);
    });
    checkoutSummaryList.appendChild(fragment);

    const total = getCartSubtotal();
    checkoutSubtotalEl.textContent = formatINR(total);
    checkoutTotalEl.textContent = formatINR(total);

    clearCheckoutErrors();
    checkoutContent.hidden = false;
    checkoutConfirmation.hidden = true;
    checkoutBackdrop.hidden = false;
    checkoutModal.hidden = false;
    document.body.classList.add("has-overlay");
    customerNameInput.focus();
  }

  function closeCheckoutModal() {
    checkoutBackdrop.hidden = true;
    checkoutModal.hidden = true;
    document.body.classList.remove("has-overlay");
    if (openCartBtn) {
      openCartBtn.focus();
    }
  }

  function validateCheckoutForm() {
    clearCheckoutErrors();
    let isValid = true;

    const name = customerNameInput.value.trim();
    const email = customerEmailInput.value.trim();
    const address = customerAddressInput.value.trim();

    if (!name) {
      nameErrorEl.textContent = "Please enter your full name.";
      customerNameInput.setAttribute("aria-invalid", "true");
      isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      emailErrorEl.textContent = "Please enter your email address.";
      customerEmailInput.setAttribute("aria-invalid", "true");
      isValid = false;
    } else if (!emailRegex.test(email)) {
      emailErrorEl.textContent = "Please enter a valid email address.";
      customerEmailInput.setAttribute("aria-invalid", "true");
      isValid = false;
    }

    if (!address) {
      addressErrorEl.textContent = "Please enter your delivery address.";
      customerAddressInput.setAttribute("aria-invalid", "true");
      isValid = false;
    }

    return { isValid, name, email };
  }

  function handleCheckoutSubmit(event) {
    event.preventDefault();
    const { isValid, name } = validateCheckoutForm();
    if (!isValid) return;

    const refCode = `CL-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    orderRefCodeEl.textContent = refCode;
    confirmationCustomerNote.textContent = `Demo order recorded for ${name}. Your cart has been cleared.`;

    state.cart = [];
    saveCart();
    renderCart();
    checkoutForm.reset();

    checkoutContent.hidden = true;
    checkoutConfirmation.hidden = false;
    confirmationDoneBtn.focus();
    announce("Demo order placed successfully. No payment was processed.");
  }

  // --- Mobile Menu ---

  function setMobileMenuOpen(isOpen) {
    mobileMenu.hidden = !isOpen;
    mobileMenuToggle.setAttribute("aria-expanded", String(isOpen));
    mobileMenuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
  }

  // --- Initialization ---

  function init() {
    if (currentYearEl) {
      currentYearEl.textContent = String(new Date().getFullYear());
    }

    state.cart = loadCart();
    renderCatalog();
    renderCart();

    categoryButtons.forEach((btn) => {
      btn.addEventListener("click", () => setCategory(btn.dataset.category));
    });

    footerCatLinks.forEach((btn) => {
      btn.addEventListener("click", () => {
        setCategory(btn.dataset.category);
        document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
      });
    });

    searchInput.addEventListener("input", () => {
      state.searchQuery = searchInput.value;
      clearSearchBtn.hidden = searchInput.value.length === 0;
      renderCatalog();
    });

    clearSearchBtn.addEventListener("click", () => {
      searchInput.value = "";
      state.searchQuery = "";
      clearSearchBtn.hidden = true;
      renderCatalog();
      searchInput.focus();
    });

    resetFiltersBtn.addEventListener("click", () => {
      searchInput.value = "";
      state.searchQuery = "";
      clearSearchBtn.hidden = true;
      setCategory("All Products");
    });

    navSearchBtn.addEventListener("click", () => {
      document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
      searchInput.focus();
    });

    openCartBtn.addEventListener("click", openCartDrawer);
    closeCartBtn.addEventListener("click", closeCartDrawer);
    continueShoppingBtn.addEventListener("click", closeCartDrawer);
    cartBackdrop.addEventListener("click", closeCartDrawer);

    openCheckoutBtn.addEventListener("click", openCheckoutModal);
    closeCheckoutBtn.addEventListener("click", closeCheckoutModal);
    checkoutBackdrop.addEventListener("click", closeCheckoutModal);
    confirmationDoneBtn.addEventListener("click", closeCheckoutModal);
    checkoutForm.addEventListener("submit", handleCheckoutSubmit);

    mobileMenuToggle.addEventListener("click", () => {
      const expanded = mobileMenuToggle.getAttribute("aria-expanded") === "true";
      setMobileMenuOpen(!expanded);
    });

    mobileNavLinks.forEach((link) => {
      link.addEventListener("click", () => setMobileMenuOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      if (!checkoutModal.hidden) {
        closeCheckoutModal();
      } else if (!cartDrawer.hidden) {
        closeCartDrawer();
      } else if (!mobileMenu.hidden) {
        setMobileMenuOpen(false);
        mobileMenuToggle.focus();
      }
    });
  }

  init();
})();
