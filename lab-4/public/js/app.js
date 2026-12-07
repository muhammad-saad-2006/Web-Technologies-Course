const productList = document.getElementById("product-list");
const resultCount = document.getElementById("result-count");
const statusMessage = document.getElementById("status-message");
const statusDot = document.getElementById("status-dot");

function formatPrice(price) {
  return "$" + Number(price).toFixed(2);
}

function renderProducts(products) {
  productList.replaceChildren();

  products.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";

    const top = document.createElement("div");
    top.className = "product-card-top";

    const id = document.createElement("span");
    id.className = "product-id";
    id.textContent = "PRODUCT " + String(product.id).padStart(2, "0");

    const category = document.createElement("span");
    category.className = "product-category";
    category.textContent = product.category;

    top.append(id, category);

    const name = document.createElement("h3");
    name.textContent = product.name;

    const color = document.createElement("p");
    color.className = "product-color";
    color.textContent = "Colour: " + product.color;

    const price = document.createElement("p");
    price.className = "product-price";
    price.textContent = formatPrice(product.price);

    card.append(top, name, color, price);
    productList.appendChild(card);
  });

  resultCount.textContent = products.length + (products.length === 1 ? " product" : " products");
}

async function loadProducts() {
  try {
    const response = await fetch("/api/products");

    if (!response.ok) {
      throw new Error("The server returned HTTP " + response.status + ".");
    }

    const products = await response.json();

    if (!Array.isArray(products)) {
      throw new Error("The API response should be a JSON array.");
    }

    renderProducts(products);
    statusMessage.textContent =
      "Connected - received " + products.length +
      " products from GET /api/products (HTTP " + response.status + ").";
    statusDot.classList.add("is-online");
  } catch (error) {
    console.error("Unable to load products:", error);
    productList.innerHTML =
      '<p class="error-message">Products could not be loaded. Make sure the Express server is running.</p>';
    resultCount.textContent = "Unavailable";
    statusMessage.textContent = "Could not connect to the products API.";
    statusDot.classList.add("is-error");
  }
}

loadProducts();
