const AUTH_KEY = "shopco_auth";
const VALID_EMAIL = "admin@example.com";
const VALID_PASSWORD = "Admin@123";

function login(email, password) {
  if (email === VALID_EMAIL && password === VALID_PASSWORD) {
    setStorageItem(AUTH_KEY, true);
    return true;
  }
  return false;
}

function logout() {
  removeStorageItem(AUTH_KEY);
}

function isLoggedIn() {
  return getStorageItem(AUTH_KEY, false) === true;
}

// Call this at the top of any protected page's script
function requireAuth() {
  if (!isLoggedIn()) {
    const redirectTo = window.location.pathname + window.location.search;
    window.location.href = "./login.html?redirect=" + encodeURIComponent(redirectTo);
  }
}