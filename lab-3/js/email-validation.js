const emailInput = document.getElementById("email-input");
    const emailFeedback = document.getElementById("email-feedback");
    const feedbackText = document.getElementById("feedback-text");

    // A simple regular expression for checking a standard email format.
    const emailPattern = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;

    function validateEmail() {
      const email = emailInput.value.trim();

      // Keep the initial state neutral until the user enters something.
      if (email === "") {
        emailInput.classList.remove("is-valid", "is-invalid");
        emailFeedback.className = "neutral";
        emailFeedback.querySelector(".icon").textContent = "i";
        feedbackText.textContent = "Enter your email address to validate it.";
        emailInput.setAttribute("aria-invalid", "false");
        return;
      }

      if (emailPattern.test(email)) {
        emailInput.classList.add("is-valid");
        emailInput.classList.remove("is-invalid");
        emailFeedback.className = "valid";
        emailFeedback.querySelector(".icon").textContent = "✓";
        feedbackText.textContent = "Valid email address format.";
        emailInput.setAttribute("aria-invalid", "false");
      } else {
        emailInput.classList.add("is-invalid");
        emailInput.classList.remove("is-valid");
        emailFeedback.className = "invalid";
        emailFeedback.querySelector(".icon").textContent = "!";
        feedbackText.textContent = "Please enter a valid email address (example: name@example.com).";
        emailInput.setAttribute("aria-invalid", "true");
      }
    }

    // Validate after every keystroke without submitting or reloading the page.
    emailInput.addEventListener("input", validateEmail);
