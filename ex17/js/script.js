const registerForm = document.getElementById("register-form");
const fullNameInput = document.getElementById("full-name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirm-password");

const fullNameFeedback = document.getElementById("full-name-feedback");
const emailFeedback = document.getElementById("email-feedback");
const passwordFeedback = document.getElementById("password-feedback");
const confirmPasswordFeedback = document.getElementById("confirm-password-feedback");
const formStatus = document.getElementById("form-status");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function setFieldState(input, feedbackEl, isValid, message) {
  input.classList.remove("is-error", "is-valid");
  feedbackEl.classList.remove("is-error", "is-valid");

  if (isValid) {
    input.classList.add("is-valid");
    input.setAttribute("aria-invalid", "false");
    feedbackEl.classList.add("is-valid");
    feedbackEl.textContent = "✓ Hợp lệ";
  } else {
    input.classList.add("is-error");
    input.setAttribute("aria-invalid", "true");
    feedbackEl.classList.add("is-error");
    feedbackEl.textContent = `✗ ${message}`;
  }

  return isValid;
}
