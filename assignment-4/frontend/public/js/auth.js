// Login, registration and the shared navigation logout action.

function showAuthMessage(message, isError = false) {
  const panel = document.getElementById("auth-message");
  if (!panel) return;

  panel.textContent = message;
  panel.hidden = false;
  panel.classList.toggle("is-error", isError);
}

function getSafeNextPath() {
  const nextPath = new URLSearchParams(window.location.search).get("next") || "/";
  // Only redirect to a local path, never an external URL.
  if (!nextPath.startsWith("/") || nextPath.startsWith("//")) return "/";
  return nextPath;
}

async function submitAuthForm(form, endpoint, fields, successMessage) {
  const button = form.querySelector('button[type="submit"]');
  const payload = {};

  fields.forEach(([key, id]) => {
    const value = document.getElementById(id).value;
    payload[key] = key === "password" ? value : value.trim();
  });

  button.disabled = true;
  showAuthMessage("Please wait...");

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "same-origin",
      body: JSON.stringify(payload)
    });
    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || "Authentication request failed.");
    }

    showAuthMessage(successMessage);
    window.location.assign(getSafeNextPath());
  } catch (error) {
    showAuthMessage(error.message, true);
  } finally {
    button.disabled = false;
  }
}

const loginForm = document.getElementById("login-form");
if (loginForm) {
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    submitAuthForm(
      loginForm,
      "/api/auth/login",
      [["email", "login-email"], ["password", "login-password"]],
      "Login successful. Redirecting..."
    );
  });
}

const registerForm = document.getElementById("register-form");
if (registerForm) {
  registerForm.addEventListener("submit", (event) => {
    event.preventDefault();
    submitAuthForm(
      registerForm,
      "/api/auth/register",
      [["name", "register-name"], ["email", "register-email"], ["password", "register-password"]],
      "Account created. Redirecting..."
    );
  });
}

document.querySelectorAll("[data-logout-button]").forEach((button) => {
  button.addEventListener("click", async () => {
    button.disabled = true;
    try {
      const response = await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "same-origin"
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || "Could not log out.");
      }
      window.location.assign("/");
    } catch (error) {
      button.disabled = false;
      window.alert(error.message);
    }
  });
});
