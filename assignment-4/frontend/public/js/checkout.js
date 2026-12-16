// Checkout summary, field validation and authenticated order creation.
const CHECKOUT_STORAGE_KEY = "allbirds-assignment-4-cart";

function readCheckoutCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CHECKOUT_STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    console.warn("Could not read the saved shopping bag.", error);
    return [];
  }
}

function escapeCheckoutHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function checkoutMoney(value) {
  return `$${Number(value).toFixed(2)}`;
}

const checkoutCart = readCheckoutCart();
const checkoutCount = checkoutCart.reduce(
  (total, item) => total + Number(item.quantity || 0), 0
);

document.querySelectorAll("#cart-count").forEach((badge) => {
  badge.textContent = checkoutCount;
  badge.setAttribute("aria-label", `${checkoutCount} items in cart`);
});

const checkoutContent = document.getElementById("checkout-content");
const emptyMessage = document.getElementById("checkout-empty-message");
const checkoutSuccess = document.getElementById("checkout-success");

if (checkoutCart.length === 0) {
  if (checkoutContent) checkoutContent.hidden = true;
  if (emptyMessage) emptyMessage.hidden = false;
} else {
  const summaryItems = document.getElementById("checkout-summary-items");
  summaryItems.innerHTML = checkoutCart.map((item) => `
    <div class="checkout-summary-item">
      <div class="checkout-summary-image-wrap">
        <img src="${escapeCheckoutHTML(item.image)}" alt="${escapeCheckoutHTML(item.name)}" />
        <span class="checkout-summary-quantity">${Number(item.quantity) || 1}</span>
      </div>
      <div class="checkout-summary-item-copy">
        <strong>${escapeCheckoutHTML(item.name)}</strong>
        <span>${escapeCheckoutHTML(item.color || "")}${item.size ? ` · Size ${escapeCheckoutHTML(item.size)}` : ""}</span>
      </div>
      <strong class="checkout-summary-item-price">${checkoutMoney(Number(item.price) * Number(item.quantity || 0))}</strong>
    </div>
  `).join("");

  const subtotal = checkoutCart.reduce(
    (total, item) => total + Number(item.price) * Number(item.quantity || 0), 0
  );
  document.getElementById("checkout-subtotal").textContent = checkoutMoney(subtotal);
  document.getElementById("checkout-total").textContent = checkoutMoney(subtotal);
}

// Each validator returns true only when the value meets the required format.
const fieldValidators = {
  "customer-name": {
    validate: (value) => /^[\p{L}][\p{L}\p{M} .'-]{1,}$/u.test(value.trim()),
    message: "Enter your full name using at least two characters."
  },
  "customer-email": {
    validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim()),
    message: "Enter a valid email address, such as name@example.com."
  },
  "customer-phone": {
    validate: (value) => {
      const formatIsValid = /^\+?[0-9][0-9\s().-]{8,18}$/.test(value.trim());
      const digitCount = value.replace(/\D/g, "").length;
      return formatIsValid && digitCount >= 10 && digitCount <= 15;
    },
    message: "Enter a valid phone number with 10 to 15 digits."
  },
  "customer-address": {
    validate: (value) => /^(?=.*[\p{L}0-9])[\s\S]{8,}$/u.test(value.trim()),
    message: "Enter a complete delivery address with at least 8 characters."
  }
};

function validateCheckoutField(input) {
  const rule = fieldValidators[input.id];
  const error = document.getElementById(`${input.id}-error`);
  const valid = rule.validate(input.value);

  input.classList.toggle("is-invalid", !valid);
  input.setAttribute("aria-invalid", String(!valid));
  if (error) error.textContent = valid ? "" : rule.message;
  return valid;
}

const checkoutForm = document.getElementById("checkout-form");

if (checkoutForm) {
  Object.keys(fieldValidators).forEach((fieldId) => {
    const input = document.getElementById(fieldId);
    input.addEventListener("input", () => validateCheckoutField(input));
    input.addEventListener("blur", () => validateCheckoutField(input));
  });

  checkoutForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const fields = Object.keys(fieldValidators).map((fieldId) =>
      document.getElementById(fieldId)
    );
    const allValid = fields.map(validateCheckoutField).every(Boolean);

    if (!allValid) {
      const firstInvalid = fields.find((field) =>
        field.classList.contains("is-invalid")
      );
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const submitButton = checkoutForm.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    submitButton.textContent = "Placing order...";
    if (checkoutSuccess) {
      checkoutSuccess.hidden = true;
      checkoutSuccess.classList.remove("is-error");
    }

    const payload = {
      items: checkoutCart.map((item) => ({
        productId: item.id,
        quantity: Number(item.quantity),
        size: item.size || ""
      })),
      delivery: {
        name: document.getElementById("customer-name").value.trim(),
        email: document.getElementById("customer-email").value.trim(),
        phone: document.getElementById("customer-phone").value.trim(),
        address: document.getElementById("customer-address").value.trim()
      }
    };

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify(payload)
      });
      const result = await response.json();

      if (response.status === 401) {
        window.location.assign("/login?next=/checkout");
        return;
      }

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Could not place the order.");
      }

      localStorage.removeItem(CHECKOUT_STORAGE_KEY);

      if (checkoutSuccess) {
        checkoutSuccess.textContent =
          `Your order was placed successfully. Order ID: ${result.order.id}. Subtotal: ${checkoutMoney(result.order.subtotal)}. No payment was processed.`;
        checkoutSuccess.hidden = false;
      }

      if (checkoutContent) checkoutContent.hidden = true;
      if (emptyMessage) emptyMessage.hidden = true;

      document.querySelectorAll("#cart-count").forEach((badge) => {
        badge.textContent = "0";
        badge.setAttribute("aria-label", "0 items in cart");
      });
    } catch (error) {
      if (checkoutSuccess) {
        checkoutSuccess.textContent = error.message;
        checkoutSuccess.hidden = false;
        checkoutSuccess.classList.add("is-error");
      }
      submitButton.disabled = false;
      submitButton.textContent = "Place Order";
    }
  });
}
