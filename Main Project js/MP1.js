document.getElementById("registrationForm").addEventListener("submit", function (e) {
    e.preventDefault();

    // Clear previous errors
    document.querySelectorAll(".error").forEach(el => el.textContent = "");
    document.getElementById("successMessage").textContent = "";

    try {
        let name = document.getElementById("name").value.trim();
        let email = document.getElementById("email").value.trim();
        let password = document.getElementById("password").value.trim();

        // Check for empty fields
        if (name === "") throw { field: "name", message: "Name is required" };
        if (email === "") throw { field: "email", message: "Email is required" };
        if (password === "") throw { field: "password", message: "Password is required" };

        // Email format validation
        let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
        if (!email.match(emailPattern)) throw { field: "email", message: "Invalid email format" };

        // If everything is fine
        document.getElementById("successMessage").textContent = "Registration successful! ✅";
        document.getElementById("registrationForm").reset();

    } catch (error) {
        document.getElementById(error.field + "Error").textContent = error.message;
    }
});
