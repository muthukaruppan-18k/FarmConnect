document.addEventListener("DOMContentLoaded", function () {
    const form = document.querySelector(".register-form");
    const nameInput = document.getElementById("reg-name");
    const kisanIdInput = document.getElementById("reg-kisanid");
    const dobInput = document.getElementById("reg-dob");
    const emailInput = document.getElementById("reg-email");
    const passwordInput = document.getElementById("reg-pass");
    const rePasswordInput = document.getElementById("reg-repass");
    const registerBtn = document.getElementById("RegisterBtn");

    form.addEventListener("submit", function (event) {
        event.preventDefault(); // Prevent form submission

        const name = nameInput.value.trim();
        const kisanId = kisanIdInput.value.trim();
        const dob = dobInput.value;
        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();
        const rePassword = rePasswordInput.value.trim();

        if (name === "" || kisanId === "" || dob === "" || email === "" || password === "" || rePassword === "") {
            alert("All fields are required!");
            return;
        }

        if (!validateEmail(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        if (password.length < 6) {
            alert("Password must be at least 6 characters long.");
            return;
        }

        if (password !== rePassword) {
            alert("Passwords do not match.");
            return;
        }

        alert("Registration successful!");
    });

    function validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
});
