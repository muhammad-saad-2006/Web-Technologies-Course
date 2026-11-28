// Assignment 3: shopping bag page
const CART_PAGE_STORAGE_KEY = "allbirds-assignment-3-cart";
const FREE_SHIPPING_THRESHOLD = 100;

function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_PAGE_STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    console.warn("Could not read the saved shopping bag.", error);
    return [];
  }
}

let cartPageItems = readCart();

function saveCartPageItems() {
  localStorage.setItem(CART_PAGE_STORAGE_KEY, JSON.stringify(cartPageItems));
}

function escapeCartHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function money(value) {
  return `$${Number(value).toFixed(2)}`;
}

function getCartCount() {
  return cartPageItems.reduce((total, item) => total + Number(item.quantity || 0), 0);
}

function updateCartBadge() {
  const count = getCartCount();
  document.querySelectorAll("#cart-count").forEach((badge) => {
    badge.textContent = count;
    badge.setAttribute("aria-label", `${count} items in cart`);
  });
}

function renderCart() {
  const itemList = document.getElementById("cart-item-list");
  if (!itemList) return;

  const emptyState = document.getElementById("cart-empty-state");
  const cartContent = document.getElementById("cart-content");
  const itemCount = getCartCount();
  const subtotal = cartPageItems.reduce((total, item) => {
    return total + Number(item.price) * Number(item.quantity || 0);
  }, 0);

  document.getElementById("cart-item-count").textContent = itemCount;
  document.getElementById("cart-items-label").textContent =
    `${itemCount} ${itemCount === 1 ? "item" : "items"}`;
  document.getElementById("cart-subtotal").textContent = money(subtotal);
  document.getElementById("cart-estimated-total").textContent = money(subtotal);

  emptyState.hidden = cartPageItems.length !== 0;
  cartContent.hidden = cartPageItems.length === 0;

  itemList.innerHTML = cartPageItems.map((item) => {
    const productId = escapeCartHTML(item.id);
    const size = escapeCartHTML(item.size || "");
    const name = escapeCartHTML(item.name);
    const color = escapeCartHTML(item.color || "");
    const image = escapeCartHTML(item.image);
    const quantity = Number(item.quantity) || 1;

    return `
      <article class="cart-item" data-cart-product="${productId}" data-cart-size="${size}">
        <a class="cart-item-image-link" href="product.html?id=${encodeURIComponent(item.id)}" aria-label="View ${name}">
          <img class="cart-item-image" src="${image}" alt="${name} in ${color}" />
        </a>
        <div class="cart-item-details">
          <div class="cart-item-topline">
            <div>
              <h3 class="cart-item-name">${name}</h3>
              <p class="cart-item-color">${color}</p>
              <p class="cart-item-size">${item.size ? `Size: ${size}` : "Size: Select on product page"}</p>
            </div>
            <strong class="cart-item-price">${money(Number(item.price) * quantity)}</strong>
          </div>
          <div class="cart-item-controls">
            <div class="cart-quantity-control" aria-label="Quantity controls">
              <button type="button" data-cart-action="decrease" data-product-id="${productId}" data-size="${size}" aria-label="Decrease quantity of ${name}">−</button>
              <span aria-live="polite">${quantity}</span>
              <button type="button" data-cart-action="increase" data-product-id="${productId}" data-size="${size}" aria-label="Increase quantity of ${name}">+</button>
            </div>
            <button type="button" class="cart-remove-button" data-cart-action="remove" data-product-id="${productId}" data-size="${size}">Remove</button>
          </div>
        </div>
      </article>
    `;
  }).join("");

  const shippingMessage = document.getElementById("cart-shipping-message");
  const progress = document.getElementById("cart-shipping-progress");
  const track = progress.parentElement;
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const percent = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  if (cartPageItems.length === 0) {
    shippingMessage.textContent = "Add items to your bag to see your shipping progress.";
  } else if (remaining > 0) {
    shippingMessage.textContent = `You're ${money(remaining)} away from free shipping on orders over ${money(FREE_SHIPPING_THRESHOLD)}.`;
  } else {
    shippingMessage.textContent = "You've reached the free-shipping threshold!";
  }

  progress.style.width = `${percent}%`;
  track.setAttribute("aria-valuenow", String(Math.round(percent)));
  updateCartBadge();
}

function updateCartItem(productId, size, action) {
  const itemIndex = cartPageItems.findIndex((item) =>
    item.id === productId && (item.size || "") === size
  );
  if (itemIndex === -1) return;

  if (action === "remove") {
    cartPageItems = cartPageItems.filter((item, index) => index !== itemIndex);
  } else if (action === "increase") {
    cartPageItems[itemIndex].quantity += 1;
  } else if (action === "decrease") {
    cartPageItems[itemIndex].quantity = Math.max(1, cartPageItems[itemIndex].quantity - 1);
  }

  saveCartPageItems();
  renderCart();
}

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-cart-action]");
  if (!button) return;

  updateCartItem(
    button.dataset.productId,
    button.dataset.size || "",
    button.dataset.cartAction
  );
});

renderCart();
updateCartBadge();
