const accounts = [];

const registerForm = document.getElementById("register-form");

registerForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const password = document.getElementById("password");
    const confirmation = document.getElementById("confirmPassword");
    const errorMessage = document.getElementById("error");

    if (password.value !== confirmation.value) {
        errorMessage.textContent = "Passwords do not match";
        errorMessage.style.color = "red";
        errorMessage.style.fontSize = "1.2em";
        return;
    }

    errorMessage.textContent = "";

    const userInfo = {
        firstName: document.getElementById("first-name").value,
        lastName: document.getElementById("last-name").value,
        email: document.getElementById("email").value,
        phoneNumber: document.getElementById("phone").value,
        password: password.value
    };

    accounts.push(userInfo);
    console.log(accounts);
});