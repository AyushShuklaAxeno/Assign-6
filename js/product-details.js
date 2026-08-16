// Fixed variant options — same for every product, as agreed
const COLOR_OPTIONS = [
  { name: "Olive", hex: "#4d4d33" },
  { name: "Green", hex: "#2b3a3a" },
  { name: "Navy", hex: "#1a1a3d" }
];
const SIZE_OPTIONS = ["Small", "Medium", "Large", "X-Large"];

let selectedQuantity = 1;
let selectedColorName = COLOR_OPTIONS[0].name;
let selectedSizeName = SIZE_OPTIONS[2]; // "Large" pre-selected, matches Figma

function buildStars(rating) {
  const fullStars = Math.round(rating);
  return "★".repeat(fullStars) + "☆".repeat(5 - fullStars);
}

function getProductImages(product) {
  return product.images || [product.image, product.image, product.image];
}

function renderGallery(product) {
  const images = getProductImages(product);
  const mainImage = document.getElementById("product-main-image");
  const thumbnailList = document.getElementById("product-thumbnails");

  mainImage.src = images[0];
  mainImage.alt = product.name;

  thumbnailList.innerHTML = "";

  images.forEach(function (imageSrc, index) {
    const thumbnail = document.createElement("button");
    thumbnail.type = "button";
    thumbnail.className = "product-gallery__thumbnail" + (index === 0 ? " product-gallery__thumbnail--active" : "");
    thumbnail.innerHTML = `<img src="${imageSrc}" alt="${product.name} view ${index + 1}" class="product-gallery__thumbnail-image">`;

    thumbnail.addEventListener("click", function () {
      mainImage.src = imageSrc;

      document.querySelectorAll(".product-gallery__thumbnail").forEach(function (button) {
        button.classList.remove("product-gallery__thumbnail--active");
      });
      thumbnail.classList.add("product-gallery__thumbnail--active");
    });

    thumbnailList.appendChild(thumbnail);
  });
}

function renderProductInfo(product) {
  document.getElementById("product-title").textContent = product.name;
  document.getElementById("product-stars").textContent = buildStars(product.rating);
  document.getElementById("product-rating-value").textContent = product.rating + "/5";
  document.getElementById("product-description").textContent = product.description;

  const priceRow = document.getElementById("product-price-row");
  priceRow.innerHTML = product.oldPrice
    ? `<span class="product-info__price">$${product.price}</span>
       <span class="product-info__price product-info__price--old">$${product.oldPrice}</span>
       <span class="product-info__discount">-${product.discount}%</span>`
    : `<span class="product-info__price">$${product.price}</span>`;
}

function renderColorOptions() {
  const container = document.getElementById("product-colors");
  container.innerHTML = "";

  COLOR_OPTIONS.forEach(function (color, index) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "product-info__color" + (index === 0 ? " product-info__color--active" : "");
    button.style.backgroundColor = color.hex;
    button.setAttribute("aria-label", color.name);

    button.addEventListener("click", function () {
      selectedColorName = color.name; // ← this line lives HERE, inside the handler

      document.querySelectorAll(".product-info__color").forEach(function (btn) {
        btn.classList.remove("product-info__color--active");
      });
      button.classList.add("product-info__color--active");
    });

    container.appendChild(button);
  });
}

function renderSizeOptions() {
  const container = document.getElementById("product-sizes");
  container.innerHTML = "";

  SIZE_OPTIONS.forEach(function (size, index) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "product-info__size" + (index === 2 ? " product-info__size--active" : "");
    button.textContent = size;

    button.addEventListener("click", function () {
      selectedSizeName = size; // ← this line lives HERE, inside the handler

      document.querySelectorAll(".product-info__size").forEach(function (btn) {
        btn.classList.remove("product-info__size--active");
      });
      button.classList.add("product-info__size--active");
    });

    container.appendChild(button);
  });
}

function setupQuantityStepper() {
  const valueDisplay = document.getElementById("product-quantity-value");
  const decreaseButton = document.getElementById("product-quantity-decrease");
  const increaseButton = document.getElementById("product-quantity-increase");

  decreaseButton.addEventListener("click", function () {
    if (selectedQuantity > 1) {
      selectedQuantity -= 1;
      valueDisplay.textContent = selectedQuantity;
    }
  });

  increaseButton.addEventListener("click", function () {
    selectedQuantity += 1;
    valueDisplay.textContent = selectedQuantity;
  });
}

function setupAddToCart(product) {
  const addButton = document.getElementById("add-to-cart-button");

  addButton.addEventListener("click", function () {
    addToCart(product.id, selectedQuantity, selectedSizeName, selectedColorName); // ← updated call, HERE

    updateCartBadge();

    const originalText = addButton.textContent;
    addButton.textContent = "Added!";
    setTimeout(function () {
      addButton.textContent = originalText;
    }, 1200);
  });
}

function setupTabs() {
  const tabButtons = document.querySelectorAll(".product-tabs__button");
  const tabPanels = document.querySelectorAll(".product-tabs__panel");

  tabButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const targetId = button.dataset.tabTarget;

      tabButtons.forEach(function (btn) { btn.classList.remove("product-tabs__button--active"); });
      tabPanels.forEach(function (panel) { panel.classList.remove("product-tabs__panel--active"); });

      button.classList.add("product-tabs__button--active");
      document.getElementById(targetId).classList.add("product-tabs__panel--active");
    });
  });
}

function renderReviewCard(review) {
  const card = document.createElement("article");
  card.className = "reviews__card";
  card.innerHTML = `
    <p class="reviews__stars">${buildStars(review.rating)}</p>
    <p class="reviews__name">${review.name}</p>
    <p class="reviews__text">"${review.text}"</p>
    <p class="reviews__date">Posted on ${review.date}</p>
  `;
  return card;
}

function renderReviews() {
  const grid = document.getElementById("reviews-grid");
  const loadMoreButton = document.getElementById("load-more-reviews");
  const countLabel = document.getElementById("reviews-count");

  countLabel.textContent = "(" + reviews.length + ")";

  let visibleCount = 4;

  function showReviews() {
    grid.innerHTML = "";
    reviews.slice(0, visibleCount).forEach(function (review) {
      grid.appendChild(renderReviewCard(review));
    });

    if (visibleCount >= reviews.length) {
      loadMoreButton.style.display = "none";
    }
  }

  loadMoreButton.addEventListener("click", function () {
    visibleCount += 4;
    showReviews();
  });

  showReviews();
}

function renderFaqs() {
  const container = document.getElementById("faq-list");
  container.innerHTML = "";

  faqs.forEach(function (faq) {
    const item = document.createElement("div");
    item.className = "faq__item";
    item.innerHTML = `
      <p class="faq__question">${faq.question}</p>
      <p class="faq__answer">${faq.answer}</p>
    `;
    container.appendChild(item);
  });
}

function renderRelatedProducts(currentProduct) {
  const grid = document.getElementById("related-products-grid");
  grid.innerHTML = "";

  const related = products
    .filter(function (product) { return product.id !== currentProduct.id; })
    .slice(0, 4);

  related.forEach(function (product) {
    grid.appendChild(createProductCard(product));
  });
}

function showProductNotFound() {
  document.querySelector(".product").innerHTML = `
    <p class="product-info__description">Sorry, we couldn't find that product.</p>
  `;
}

document.addEventListener("DOMContentLoaded", function () {
  requireAuth();

  const params = new URLSearchParams(window.location.search);
  const productId = params.get("id");
  const product = getProductById(productId);

  if (!product) {
    showProductNotFound();
    return;
  }

  renderGallery(product);
  renderProductInfo(product);
  renderColorOptions();
  renderSizeOptions();
  setupQuantityStepper();
  setupAddToCart(product);
  setupTabs();
  renderReviews();
  renderFaqs();
  renderRelatedProducts(product);
});