function updateCartBadge() {
  const badge = document.getElementById("cart-count");
  if (badge) {
    badge.textContent = getCartCount();
  }
}

function updateAuthLink() {
  const authLink = document.querySelector(".site-header__action[href='./login.html']");
  if (!authLink) return;

  if (isLoggedIn()) {
    authLink.textContent = "⏻"; // logout icon
    authLink.href = "#";
    authLink.addEventListener("click", function (event) {
      event.preventDefault();
      logout();
      window.location.href = "./index.html";
    });
  }
}

document.addEventListener("DOMContentLoaded", function () {
  // Close the announcement bar
  const closeButton = document.querySelector(".announcement-bar__close");
  const announcementBar = document.querySelector(".announcement-bar");

  if (closeButton && announcementBar) {
    closeButton.addEventListener("click", function () {
      announcementBar.style.display = "none";
    });
  }

  // Toggle mobile navigation
  const menuButton = document.querySelector(".site-header__menu-button");
  const navigation = document.querySelector(".site-header__navigation");

  if (menuButton && navigation) {
    menuButton.addEventListener("click", function () {
      navigation.classList.toggle("site-header__navigation--open");
    });
  }

  // Keep header state in sync with localStorage on every page load
  updateCartBadge();
  updateAuthLink();
});