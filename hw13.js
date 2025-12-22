const form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const message = document.getElementById("message").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();

    const nameError = document.getElementById("nameError");
    const messageError = document.getElementById("messageError");
    const phoneError = document.getElementById("phoneError");
    const emailError = document.getElementById("emailError");

    const phoneRegex = /^\+380\d{9}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let isValid = true;

    [nameError, messageError, phoneError, emailError].forEach(err => {
        err.style.display = "none";
        err.textContent = "";
    });

    if (name === "") {
        nameError.textContent = "Name is required";
        nameError.style.display = "block";
        isValid = false;
    }

    if (message.length < 5) {
        messageError.textContent = "Message must be at least 5 characters";
        messageError.style.display = "block";
        isValid = false;
    }

    if (!phoneRegex.test(phone)) {
        phoneError.textContent = "Phone must start with +380 and contain 12 digits";
        phoneError.style.display = "block";
        isValid = false;
    }

    if (!emailRegex.test(email)) {
        emailError.textContent = "Invalid email format";
        emailError.style.display = "block";
        isValid = false;
    }

    if (isValid) {
        console.log({
            name,
            message,
            phone,
            email
        });

        form.reset();
    }
});
