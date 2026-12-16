// Login, registration, inline validation and password visibility controls.

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function showAuthMessage(message, isError = false) {
  const panel = document.getElementById("auth-message");
  if (!panel) return;

  panel.textContent = message;
  panel.hidden = false;
  panel.classList.toggle("is-error", isError);
}

function clearAuthMessage() {
  const panel = document.getElementById("auth-message");
  if (!panel) return;

  panel.textContent = "";
  panel.hidden = true;
  panel.classList.remove("is-error");
}

function getSafeNextPath() {
  const nextPath = new URLSearchParams(window.location.search).get("next") || "/";
  // Only redirect to a local path, never an external URL.
  if (!nextPath.startsWith("/") || nextPath.startsWith("//")) return "/";
  return nextPath;
}

function setFieldError(input, message) {
  const errorElement = document.getElementById(input.id + "-error");
  input.classList.toggle("is-invalid", Boolean(message));
  const hasValue = input.type === "password"
    ? input.value.length > 0
    : input.value.trim().length > 0;
  input.classList.toggle("is-valid", !message && hasValue);
  input.setAttribute("aria-invalid", String(Boolean(message)));

  if (errorElement) {
    errorElement.textContent = message || "";
    errorElement.classList.toggle("is-visible", Boolean(message));
  }
}

function validateEmail(input) {
  const email = input.value.trim();
  let message = "";

  if (!email) {
    message = "Please enter your email address.";
  } else if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    message = "Please enter a valid email address, for example name@example.com.";
  }

  setFieldError(input, message);
  return !message;
}

function validateName(input) {
  const name = input.value.trim();
  let message = "";

  if (name.length < 2) {
    message = "Please enter your full name (at least 2 characters).";
  } else if (name.length > 80) {
    message = "Your name must not exceed 80 characters.";
  }

  setFieldError(input, message);
  return !message;
}

function getPasswordChecks(password) {
  return {
    length: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[^A-Za-z0-9\s]/.test(password)
  };
}

function updatePasswordRules(password) {
  const checks = getPasswordChecks(password);

  Object.entries(checks).forEach(([rule, passed]) => {
    const item = document.querySelector('[data-password-rule="' + rule + '"]');
    if (!item) return;

    item.classList.toggle("is-met", passed);
    item.classList.toggle("is-unmet", Boolean(password) && !passed);
  });

  return Object.values(checks).every(Boolean);
}

function validateRegistrationPassword(input) {
  const valid = updatePasswordRules(input.value);
  const message = valid
    ? ""
    : "Your password must meet all the requirements listed below.";

  setFieldError(input, message);
  return valid;
}

function togglePassword(button) {
  const input = document.getElementById(button.dataset.target);
  if (!input) return;

  const shouldShow = input.type === "password";
  input.type = shouldShow ? "text" : "password";
  button.textContent = shouldShow ? "Hide" : "Show";
  button.setAttribute("aria-label", shouldShow ? "Hide password" : "Show password");
  button.setAttribute("aria-pressed", String(shouldShow));
}

document.querySelectorAll("[data-password-toggle]").forEach((button) => {
  button.addEventListener("click", () => togglePassword(button));
});

function getFormPayload(form, fields) {
  const payload = {};

  fields.forEach(([key, id]) => {
    const input = document.getElementById(id);
    payload[key] = key === "password" ? input.value : input.value.trim();
  });

  return payload;
}

async function submitAuthForm(form, endpoint, payload, successMessage) {
  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  clearAuthMessage();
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

// Login form
const loginForm = document.getElementById("login-form");
if (loginForm) {
  const emailInput = document.getElementById("login-email");
  const passwordInput = document.getElementById("login-password");

  emailInput.addEventListener("blur", () => validateEmail(emailInput));
  emailInput.addEventListener("input", () => {
    if (emailInput.classList.contains("is-invalid")) validateEmail(emailInput);
  });

  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const emailValid = validateEmail(emailInput);
    const passwordValid = passwordInput.value.length > 0;
    setFieldError(passwordInput, passwordValid ? "" : "Please enter your password.");

    if (!emailValid || !passwordValid) return;

    submitAuthForm(
      loginForm,
      "/api/auth/login",
      getFormPayload(loginForm, [
        ["email", "login-email"],
        ["password", "login-password"]
      ]),
      "Login successful. Redirecting..."
    );
  });
}

// Registration form
const registerForm = document.getElementById("register-form");
if (registerForm) {
  const nameInput = document.getElementById("register-name");
  const emailInput = document.getElementById("register-email");
  const passwordInput = document.getElementById("register-password");

  nameInput.addEventListener("blur", () => validateName(nameInput));
  nameInput.addEventListener("input", () => {
    if (nameInput.classList.contains("is-invalid")) validateName(nameInput);
  });

  emailInput.addEventListener("blur", () => validateEmail(emailInput));
  emailInput.addEventListener("input", () => {
    if (emailInput.classList.contains("is-invalid")) validateEmail(emailInput);
  });

  passwordInput.addEventListener("input", () => {
    updatePasswordRules(passwordInput.value);
    if (passwordInput.classList.contains("is-invalid")) {
      validateRegistrationPassword(passwordInput);
    }
  });
  passwordInput.addEventListener("blur", () => {
    if (passwordInput.value) validateRegistrationPassword(passwordInput);
  });

  registerForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameValid = validateName(nameInput);
    const emailValid = validateEmail(emailInput);
    const passwordValid = validateRegistrationPassword(passwordInput);

    if (!nameValid || !emailValid || !passwordValid) {
      const firstInvalid = registerForm.querySelector(".is-invalid");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    submitAuthForm(
      registerForm,
      "/api/auth/register",
      getFormPayload(registerForm, [
        ["name", "register-name"],
        ["email", "register-email"],
        ["password", "register-password"]
      ]),
      "Account created. Redirecting..."
    );
  });
}

// Shared navigation logout action. It is present on storefront pages only.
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
