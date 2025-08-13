document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  // Clear previous messages
  document.querySelectorAll(".error-message").forEach(el => el.textContent = "");
  document.getElementById("success-message").textContent = "";

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  let isValid = true;

  // Name validation
  if (name === "") {
    showError("name", "Name is required.");
    isValid = false;
  }

  // Email validation
  if (email === "") {
    showError("email", "Email is required.");
    isValid = false;
  } else if (!validateEmail(email)) {
    showError("email", "Please enter a valid email.");
    isValid = false;
  }

  // Message validation
  if (message === "") {
    showError("message", "Message is required.");
    isValid = false;
  }

  if (isValid) {
    document.getElementById("success-message").textContent = "Thank you! Your message has been received.";
    document.getElementById("contactForm").reset();
  }
});

// Helper to show error messages
function showError(fieldId, message) {
  const field = document.getElementById(fieldId);
  const errorElement = field.parentElement.querySelector(".error-message");
  errorElement.textContent = message;
}

// Email validation with regex
function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}
