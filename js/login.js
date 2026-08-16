function getRedirectTarget() {
  const params = new URLSearchParams(window.location.search);
  return params.get("redirect") || "./index.html";
}

document.addEventListener("DOMContentLoaded", function () {
  // If already logged in, no reason to see the login form
  if (isLoggedIn()) {
    window.location.href = getRedirectTarget();
    return;
  }

  const form = document.getElementById("login-form");
  const formError = document.getElementById("login-form-error");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("login-email").value.trim();
    const password = document.getElementById("login-password").value;

    formError.textContent = "";

    let hasError = false;

    if (!email) {
      hasError = true;
    }

    if (!password) {
      hasError = true;
    }

    if (hasError) return;

    const success = login(email, password);

    if (success) {
      window.location.href = getRedirectTarget();
    } else {
      formError.textContent = "Incorrect email or password. Please try again.";
    }
  });
});