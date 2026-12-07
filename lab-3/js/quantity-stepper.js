// Keep the quantity in JavaScript state, beginning at one.
    let quantity = 1;

    const quantityValue = document.getElementById("quantity-value");
    const decreaseButton = document.getElementById("decrease-button");
    const increaseButton = document.getElementById("increase-button");
    const stepperHint = document.getElementById("stepper-hint");

    // Update the displayed number and disable minus at the minimum.
    function updateQuantity() {
      quantityValue.textContent = quantity;
      decreaseButton.disabled = quantity === 1;
      stepperHint.textContent = quantity === 1
        ? "Minimum quantity: 1"
        : `Current quantity: ${quantity}`;
    }

    decreaseButton.addEventListener("click", () => {
      if (quantity > 1) {
        quantity -= 1;
        updateQuantity();
      }
    });

    increaseButton.addEventListener("click", () => {
      quantity += 1;
      updateQuantity();
    });

    updateQuantity();
