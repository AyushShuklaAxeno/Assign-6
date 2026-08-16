function buildStars(rating) {
  const fullStars = Math.round(rating);
  return "★".repeat(fullStars) + "☆".repeat(5 - fullStars);
}

function buildPriceHTML(product) {
  if (!product.oldPrice) {
    return `<span class="product-card__price">$${product.price}</span>`;
  }

  return `
    <span class="product-card__price">$${product.price}</span>
    <span class="product-card__price product-card__price--old">$${product.oldPrice}</span>
    <span class="product-card__discount">-${product.discount}%</span>
  `;
}

function createProductCard(product) {
  const card = document.createElement("article");
  card.className = "product-card";

  card.innerHTML = `
    <a href="./product.html?id=${product.id}" class="product-card__link">
      <div class="product-card__image-wrapper">
        <img src="${product.image}" alt="${product.name}" class="product-card__image">
      </div>
      <h3 class="product-card__title">${product.name}</h3>
      <p class="product-card__rating">
        <span class="product-card__stars">${buildStars(product.rating)}</span>
        <span>${product.rating}/5</span>
      </p>
      <div class="product-card__price-row">
        ${buildPriceHTML(product)}
      </div>
    </a>
  `;

  return card;
}

function renderProductGrid(gridId, category) {
  const grid = document.getElementById(gridId);
  if (!grid) return;

  const filtered = products.filter(function (product) {
    return product.category === category;
  });

  filtered.forEach(function (product) {
    grid.appendChild(createProductCard(product));
  });
}

document.addEventListener("DOMContentLoaded", function () {
  renderProductGrid("new-arrivals-grid", "new-arrivals");
  renderProductGrid("top-selling-grid", "top-selling");
});