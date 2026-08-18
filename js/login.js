function getRedirectTarget() {
  const params = new URLSearchParams(window.location.search);
  return params.get("redirect") || "./index.html";
}

document.addEventListener("DOMContentLoaded", function () {
  if (isLoggedIn()) {
    window.location.href = getRedirectTarget();
    return;
  }

  const form = document.getElementById("login-form");
  const errorText = document.getElementById("login-error-text");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("login-email").value.trim();
    const password = document.getElementById("login-password").value;

    errorText.classList.remove("login__error-text--visible");

    if (!email || !password) {
      return;
    }

    const success = login(email, password);

    if (success) {
      window.location.href = getRedirectTarget();
    } else {
      console.log("Invalid Credentials");
      errorText.classList.add("login__error-text--visible");
    }
  });
});