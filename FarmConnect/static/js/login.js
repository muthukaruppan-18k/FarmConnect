document.addEventListener("DOMContentLoaded", function () {
    const form = document.querySelector(".login-form");
    const emailInput = document.getElementById("log-email");
    const passwordInput = document.getElementById("log-pass");

    form.addEventListener("submit", function (event) {
        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();

        // Check email format
        if (!validateEmail(email)) {
            event.preventDefault(); // Stop form if invalid
            alert("Please enter a valid email address.");
            return;
        }

        // Check password length
        if (password.length < 6) {
            event.preventDefault(); // Stop form if invalid
            alert("Password must be at least 6 characters long.");
            return;
        }

        // ✅ If everything is valid, form submits normally to Django!
    });

    function validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
});
