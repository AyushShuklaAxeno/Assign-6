function renderCartItem(item) {
  const row = document.createElement("article");
  row.className = "cart-item";

  row.innerHTML = `
    <img src="${item.product.image}" alt="${item.product.name}" class="cart-item__image">

    <div class="cart-item__details">
      <div class="cart-item__header">
        <h3 class="cart-item__title">${item.product.name}</h3>
        <button type="button" class="cart-item__remove" aria-label="Remove item">🗑</button>
      </div>

      <p class="cart-item__meta">Size: ${item.size}</p>
      <p class="cart-item__meta">Color: ${item.color}</p>

      <div class="cart-item__footer">
        <p class="cart-item__price">$${item.product.price}</p>

        <div class="cart-item__quantity">
          <button type="button" class="cart-item__quantity-button" data-action="decrease">−</button>
          <span class="cart-item__quantity-value">${item.quantity}</span>
          <button type="button" class="cart-item__quantity-button" data-action="increase">+</button>
        </div>
      </div>
    </div>
  `;

  row.querySelector(".cart-item__remove").addEventListener("click", function () {
    removeFromCart(item.productId, item.size, item.color);
    renderCartPage();
  });

  row.querySelector('[data-action="decrease"]').addEventListener("click", function () {
    updateCartQuantity(item.productId, item.size, item.color, item.quantity - 1);
    renderCartPage();
  });

  row.querySelector('[data-action="increase"]').addEventListener("click", function () {
    updateCartQuantity(item.productId, item.size, item.color, item.quantity + 1);
    renderCartPage();
  });

  return row;
}

function renderEmptyCart() {
  document.getElementById("cart-items").innerHTML = `
    <div class="cart-empty">
      <p class="cart-empty__text">Your cart is empty.</p>
      <a href="./index.html" class="btn">Continue Shopping</a>
    </div>
  `;
}

function renderOrderSummary() {
  const totals = getTotals();
  const summary = document.getElementById("order-summary");

  summary.innerHTML = `
    <h2 class="order-summary__title">Order Summary</h2>

    <div class="order-summary__row">
      <span>Subtotal</span>
      <span>$${totals.subtotal.toFixed(0)}</span>
    </div>

    ${totals.coupon ? `
    <div class="order-summary__row order-summary__row--discount">
      <span>Discount (-${Math.round(totals.discountRate * 100)}%)</span>
      <span>-$${totals.discount.toFixed(0)}</span>
    </div>` : ""}

    <div class="order-summary__row">
      <span>Delivery Fee</span>
      <span>$${totals.deliveryFee}</span>
    </div>

    <div class="order-summary__row order-summary__row--total">
      <span>Total</span>
      <span>$${totals.total.toFixed(0)}</span>
    </div>

    <form class="order-summary__coupon-form" id="coupon-form">
      <input type="text" id="coupon-input" class="order-summary__coupon-input" placeholder="Add promo code">
      <button type="submit" class="btn btn--small btn--hero">Apply</button>
    </form>

    <p class="order-summary__coupon-message" id="coupon-message"></p>

    <button type="button" class="btn btn--small btn--hero order-summary__checkout-button" id="checkout-button">
      Go to Checkout →
    </button>
  `;

  document.getElementById("coupon-form").addEventListener("submit", function (event) {
    event.preventDefault();
    const code = document.getElementById("coupon-input").value;
    const result = applyCoupon(code);

    document.getElementById("coupon-message").textContent = result.message;
    if (result.success) renderCartPage();
  });

  document.getElementById("checkout-button").addEventListener("click", handleCheckout);
}

let pendingCheckoutSuccess = false; // tracks which flow triggered the modal

function openModal(type, title, text) {
  const icon = document.getElementById("modal-icon");
  const modalTitle = document.getElementById("modal-title");
  const modalText = document.getElementById("modal-text");

  icon.textContent = type === "success" ? "✓" : "!";
  icon.classList.toggle("modal__icon--error", type === "error");
  modalTitle.textContent = title;
  modalText.textContent = text;

  pendingCheckoutSuccess = type === "success";

  document.getElementById("checkout-modal").classList.add("modal--open");
}

function handleCheckout() {
  if (getCartWithProducts().length === 0) {
    openModal(
      "error",
      "Cart is Empty",
      "Please add at least one product before checking out."
    );
    return;
  }

  openModal(
    "success",
    "Order Successful!",
    "Your order has been placed successfully."
  );
}

function closeCheckoutModal() {
  document.getElementById("checkout-modal").classList.remove("modal--open");
  if (pendingCheckoutSuccess) {
    clearCart();
    updateCartBadge();
    renderCartPage();
  }
}

function renderCartPage() {
  const items = getCartWithProducts();

  if (items.length === 0) {
    renderEmptyCart();
  } else {
    const container = document.getElementById("cart-items");
    container.innerHTML = "";
    items.forEach(function (item) {
      container.appendChild(renderCartItem(item));
    });
  }

  renderOrderSummary();
}

document.addEventListener("DOMContentLoaded", function () {
  requireAuth();
  renderCartPage();

  document.getElementById("checkout-modal-close").addEventListener("click", closeCheckoutModal);
});