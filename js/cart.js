const CART_KEY = "shopco_cart";
const DELIVERY_FEE = 15;
const COUPONS = { SAVE10: 0.10, SAVE20: 0.20 };

function getCart() {
  return getStorageItem(CART_KEY, { items: [], coupon: null });
}

function saveCart(cart) {
  setStorageItem(CART_KEY, cart);
}

function addToCart(productId, quantity, size, color) {
  const cart = getCart();
  const existingItem = cart.items.find(function (item) {
    return item.productId === productId && item.size === size && item.color === color;
  });

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.items.push({ productId: productId, quantity: quantity, size: size, color: color });
  }

  saveCart(cart);
}

function updateCartQuantity(productId, size, color, quantity) {
  const cart = getCart();

  if (quantity <= 0) {
    cart.items = cart.items.filter(function (item) {
      return !(item.productId === productId && item.size === size && item.color === color);
    });
  } else {
    const item = cart.items.find(function (item) {
      return item.productId === productId && item.size === size && item.color === color;
    });
    if (item) item.quantity = quantity;
  }

  saveCart(cart);
}

function removeFromCart(productId, size, color) {
  updateCartQuantity(productId, size, color, 0);
}

function applyCoupon(code) {
  const cart = getCart();
  const normalizedCode = code.trim().toUpperCase();

  if (!COUPONS.hasOwnProperty(normalizedCode)) {
    return { success: false, message: "Invalid coupon code." };
  }

  cart.coupon = normalizedCode;
  saveCart(cart);
  return { success: true, message: "Coupon applied!" };
}

function clearCart() {
  saveCart({ items: [], coupon: null });
}

function getCartCount() {
  const cart = getCart();
  return cart.items.reduce(function (total, item) {
    return total + item.quantity;
  }, 0);
}

// Joins raw cart items with full product data (price, name, image)
function getCartWithProducts() {
  const cart = getCart();
  return cart.items
    .map(function (item) {
      return Object.assign({}, item, { product: getProductById(item.productId) });
    })
    .filter(function (item) {
      return item.product !== null;
    });
}

// Always recalculated fresh — never stored — so it can never go stale
function getTotals() {
  const items = getCartWithProducts();
  const subtotal = items.reduce(function (sum, item) {
    return sum + item.product.price * item.quantity;
  }, 0);

  const cart = getCart();
  const discountRate = cart.coupon ? COUPONS[cart.coupon] : 0;
  const discount = subtotal * discountRate;
  const deliveryFee = items.length > 0 ? DELIVERY_FEE : 0;
  const total = subtotal - discount + deliveryFee;

  return {
    subtotal: subtotal,
    discountRate: discountRate,
    discount: discount,
    deliveryFee: deliveryFee,
    total: total,
    coupon: cart.coupon
  };
}