const announcements = [
  "Due to increased demand, orders may take up to 30 days to ship.",
  "Free ground shipping on orders over $100",
];

// Homepage announcement controls
const announcementMessage = document.getElementById("announcement-message");
const previousButton = document.getElementById("previous-announcement");
const nextButton = document.getElementById("next-announcement");

if (announcementMessage && previousButton && nextButton) {
  let currentAnnouncement = 0;
  let animationInProgress = false;

  function showAnnouncement(index) {
    if (animationInProgress) return;
    animationInProgress = true;
    currentAnnouncement = (index + announcements.length) % announcements.length;
    announcementMessage.classList.add("is-changing");
    setTimeout(() => {
      announcementMessage.textContent = announcements[currentAnnouncement];
      announcementMessage.classList.remove("is-changing");
      animationInProgress = false;
    }, 180);
  }

  previousButton.addEventListener("click", () => showAnnouncement(currentAnnouncement - 1));
  nextButton.addEventListener("click", () => showAnnouncement(currentAnnouncement + 1));
  setInterval(() => showAnnouncement(currentAnnouncement + 1), 5000);
}

// Homepage category-card scroll effect
const smallScreen = window.matchMedia("(max-width: 991.98px)");
const categoryScroll = document.querySelector(".category-scroll");
const categoryCards = document.querySelectorAll(".category-card");

if (categoryScroll && categoryCards.length && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle("is-active", smallScreen.matches && entry.isIntersecting);
      });
    },
    { root: categoryScroll, rootMargin: "0px -49% 0px -49%" },
  );

  categoryCards.forEach((card) => observer.observe(card));
  smallScreen.addEventListener("change", () => {
    categoryCards.forEach((card) => {
      card.classList.remove("is-active");
      observer.unobserve(card);
      observer.observe(card);
    });
  });
}

// Homepage Best Sellers arrow controls
const productRow = document.getElementById("product-row");
const productPrev = document.getElementById("products-prev");
const productNext = document.getElementById("products-next");

if (productRow && productPrev && productNext) {
  function cardStep() {
    const card = productRow.querySelector(".product-card");
    if (!card) return 0;
    const gap = parseFloat(getComputedStyle(productRow).columnGap) || 0;
    return card.offsetWidth + gap;
  }

  function updateArrows() {
    productPrev.disabled = productRow.scrollLeft <= 1;
    productNext.disabled = productRow.scrollLeft + productRow.clientWidth >= productRow.scrollWidth - 1;
  }

  productPrev.addEventListener("click", () => productRow.scrollBy({ left: -cardStep(), behavior: "smooth" }));
  productNext.addEventListener("click", () => productRow.scrollBy({ left: cardStep(), behavior: "smooth" }));
  productRow.addEventListener("scroll", updateArrows);
  window.addEventListener("resize", updateArrows);
  window.addEventListener("load", updateArrows);
  updateArrows();
}



// ------------------------------------------------------------
// Assignment 3: products.json, dynamic product cards and cart
// ------------------------------------------------------------

const CART_STORAGE_KEY = "allbirds-assignment-3-cart";
let products = [];
let cart = loadCart();

function loadCart() {
  try {
    const savedCart = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "[]");
    return Array.isArray(savedCart) ? savedCart : [];
  } catch (error) {
    console.warn("Could not read the saved cart. Starting with an empty cart.", error);
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch (error) {
    console.warn("The cart is available for this page, but could not be saved.", error);
  }
}

function updateCartCount() {
  const count = cart.reduce((total, item) => total + Number(item.quantity || 0), 0);
  document.querySelectorAll("#cart-count").forEach((element) => {
    element.textContent = count;
    element.setAttribute("aria-label", `${count} items in cart`);
  });
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

function formatPrice(price) {
  return `$${Number(price).toFixed(0)}`;
}

function addProductToCart(productId, quantity = 1, size = "") {
  const product = products.find((item) => item.id === productId);
  if (!product) {
    console.error("Product could not be found:", productId);
    return false;
  }

  const safeQuantity = Math.max(1, Number.parseInt(quantity, 10) || 1);
  const selectedSize = size || "";
  const existingItem = cart.find(
    (item) => item.id === product.id && (item.size || "") === selectedSize
  );

  if (existingItem) {
    existingItem.quantity += safeQuantity;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      color: product.color,
      price: Number(product.price),
      image: product.image,
      quantity: safeQuantity,
      size: selectedSize,
    });
  }

  saveCart();
  updateCartCount();
  return true;
}

// Expose the in-memory array and add function for later cart-page work.
window.cart = cart;
window.addProductToCart = addProductToCart;

function renderProductCards(productList) {
  const productRow = document.getElementById("product-row");
  if (!productRow) return;

  productRow.innerHTML = productList.map((product) => {
    const productUrl = `product.html?id=${encodeURIComponent(product.id)}`;
    const imagePath = escapeHTML(product.image);
    const name = escapeHTML(product.name);
    const color = escapeHTML(product.color);
    const price = formatPrice(product.price);
    const badge = product.isNew
      ? '<span class="badge badge-new rounded-pill text-uppercase fw-semibold position-absolute top-0 start-0 m-3">New</span>'
      : "";

    return `
      <article class="card product-card border-1 rounded-4 overflow-hidden flex-shrink-0 position-relative">
        ${badge}
        <img src="${imagePath}" alt="${name} in ${color}" class="card-img-top" loading="lazy" />
        <div class="card-body px-3 pt-0 pb-3">
          <h5 class="small fw-semibold text-uppercase mb-0">
            <a href="${productUrl}" class="stretched-link text-dark text-decoration-none">${name}</a>
          </h5>
          <p class="small mb-3">${color}</p>
          <div class="d-flex justify-content-between align-items-center">
            <span class="fw-semibold">${price}</span>
            <button
              type="button"
              class="position-relative z-2 small fw-semibold text-uppercase text-dark text-decoration-none bg-transparent border-0 p-0 quick-add-button"
              data-add-to-cart
              data-product-id="${escapeHTML(product.id)}"
              aria-label="Add ${name} to cart"
            >
              <i class="bi bi-bag"></i>
              <span class="d-none d-md-inline">Quick </span>Add
            </button>
          </div>
          <p class="d-md-none small text-secondary mt-1 mb-0">Select sizes on the product page</p>
        </div>
      </article>
    `;
  }).join("");

  updateProductArrows();
}

function updateProductArrows() {
  const productRow = document.getElementById("product-row");
  const previousButton = document.getElementById("products-prev");
  const nextButton = document.getElementById("products-next");
  if (!productRow || !previousButton || !nextButton) return;

  previousButton.disabled = productRow.scrollLeft <= 1;
  nextButton.disabled =
    productRow.scrollLeft + productRow.clientWidth >= productRow.scrollWidth - 1;
}

function setupProductCarousel() {
  const productRow = document.getElementById("product-row");
  const previousButton = document.getElementById("products-prev");
  const nextButton = document.getElementById("products-next");
  if (!productRow || !previousButton || !nextButton) return;

  function cardStep() {
    const card = productRow.querySelector(".product-card");
    if (!card) return 0;
    const gap = parseFloat(getComputedStyle(productRow).columnGap) || 0;
    return card.offsetWidth + gap;
  }

  previousButton.addEventListener("click", () => {
    productRow.scrollBy({ left: -cardStep(), behavior: "smooth" });
  });
  nextButton.addEventListener("click", () => {
    productRow.scrollBy({ left: cardStep(), behavior: "smooth" });
  });
  productRow.addEventListener("scroll", updateProductArrows);
  window.addEventListener("resize", updateProductArrows);
  window.addEventListener("load", updateProductArrows);
  updateProductArrows();
}

function renderProductDetail(productList) {
  const titleElement = document.getElementById("product-title");
  if (!titleElement) return;

  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get("id") || "womens-cruiser-slip-on";
  const product = productList.find((item) => item.id === requestedId) || productList[0];

  if (!product) return;

  document.title = `${product.name} | Allbirds Clone`;
  document.getElementById("product-breadcrumb-name").textContent = product.name;
  document.getElementById("product-category").textContent = product.category;
  titleElement.textContent = product.name;
  document.getElementById("product-price").textContent = formatPrice(product.price);
  document.getElementById("product-color").textContent = product.color;

  const image = document.getElementById("product-image");
  image.src = product.image;
  image.alt = `${product.name} in ${product.color}`;

  const description = document.getElementById("product-description");
  const sizeGroup = document.getElementById("product-size-group");
  const detailsSection = document.getElementById("product-details-copy");
  const officialLink = document.getElementById("official-product-link");
  const addButton = document.getElementById("product-add-button");

  addButton.dataset.productId = product.id;
  document.getElementById("product-button-price").textContent = formatPrice(product.price);

  if (product.description) {
    description.textContent = product.description;
  } else {
    description.textContent =
      "This item appears in the Best Sellers collection. Product-specific details have not been added to this course project.";
  }

  if (product.requiresSize && Array.isArray(product.sizes)) {
    sizeGroup.hidden = false;
    document.getElementById("shoe-size-label").textContent =
      product.sizeLabel || "US shoe size";
    document.getElementById("product-size-note").textContent =
      product.sizeNote || "";
    const sizeSelect = document.getElementById("shoe-size");
    sizeSelect.innerHTML =
      '<option value="" selected disabled>Select a size</option>' +
      product.sizes.map((size) => `<option value="${escapeHTML(size)}">${escapeHTML(size)}</option>`).join("");
  } else {
    sizeGroup.hidden = true;
  }

  if (Array.isArray(product.features) && product.features.length) {
    detailsSection.hidden = false;
    document.getElementById("product-feature-list").innerHTML =
      product.features.map((feature) => `<li>${escapeHTML(feature)}</li>`).join("");
  } else {
    detailsSection.hidden = true;
  }

  if (product.officialUrl) {
    officialLink.href = product.officialUrl;
    officialLink.hidden = false;
  } else {
    officialLink.hidden = true;
  }
}

async function loadProducts() {
  try {
    const response = await fetch("products.json");
    if (!response.ok) {
      throw new Error(`Could not load products.json (HTTP ${response.status}).`);
    }

    const loadedProducts = await response.json();
    if (!Array.isArray(loadedProducts)) {
      throw new Error("products.json must contain an array of products.");
    }

    products = loadedProducts;
    renderProductCards(products);
    renderProductDetail(products);
  } catch (error) {
    console.error("Product loading failed:", error);
    const productRow = document.getElementById("product-row");
    if (productRow) {
      productRow.innerHTML =
        '<p class="small text-danger p-3">Products could not be loaded. Please run this project using a local web server.</p>';
    }
  }
}

// One delegated click handler supports both homepage quick-add buttons and product detail.
document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-add-to-cart]");
  if (!button) return;

  const productId = button.dataset.productId;
  const quantitySelect = document.getElementById("quantity");
  const sizeSelect = document.getElementById("shoe-size");
  const selectedSize = sizeSelect && !document.getElementById("product-size-group").hidden
    ? sizeSelect.value
    : "";

  if (sizeSelect && !document.getElementById("product-size-group").hidden && !selectedSize) {
    sizeSelect.setCustomValidity("Please select a shoe size before adding this item.");
    sizeSelect.reportValidity();
    sizeSelect.addEventListener("change", () => sizeSelect.setCustomValidity(""), { once: true });
    return;
  }

  const quantity = quantitySelect ? quantitySelect.value : 1;
  if (!addProductToCart(productId, quantity, selectedSize)) return;

  const originalContent = button.innerHTML;
  button.textContent = "Added";
  button.disabled = true;
  window.setTimeout(() => {
    button.innerHTML = originalContent;
    button.disabled = false;
  }, 1100);
});

updateCartCount();
setupProductCarousel();
loadProducts();
