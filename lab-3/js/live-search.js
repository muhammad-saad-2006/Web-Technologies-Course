// The ten product names are hardcoded as required by the lab drill.
    const products = [
      "Wool Runner",
      "Tree Runner",
      "Wool Runner Mizzle",
      "Tree Dasher 2",
      "Wool Piper",
      "Tree Lounger",
      "Wool Cruiser",
      "Tree Breezer",
      "Canvas Cruiser",
      "Runner NZ Slip On"
    ];

    const searchInput = document.getElementById("product-search");
    const productList = document.getElementById("product-list");
    const resultCount = document.getElementById("result-count");
    const emptyState = document.getElementById("empty-state");

    // Render only the product names that match the current search text.
    function renderProducts(searchText = "") {
      const query = searchText.trim().toLowerCase();
      const filteredProducts = products.filter((product) =>
        product.toLowerCase().includes(query)
      );

      productList.replaceChildren();
      filteredProducts.forEach((product) => {
        const item = document.createElement("li");
        item.textContent = product;
        productList.appendChild(item);
      });

      resultCount.textContent = `${filteredProducts.length} of ${products.length} products`;
      emptyState.hidden = filteredProducts.length !== 0;
    }

    // The input event fires on every change, so no submit or page reload is needed.
    searchInput.addEventListener("input", (event) => {
      renderProducts(event.target.value);
    });

    renderProducts();
