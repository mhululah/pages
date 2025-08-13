[21:13, 11/08/2025] Rashid rashid: document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let emailField = document.getElementById("email");
    let passwordField = document.getElementById("password");
    let errorMsg = document.getElementById("errorMsg");

    let emailValue = emailField.value.trim();

    
    if (!emailValue.includes("@")) {
        emailValue += "@gmail.com";
        emailField.value = emailValue;
    }

   
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailValue)) {
        errorMsg.textContent = "Please enter a valid email address.";
        return;
    }

    if (passwordField.value.trim() === "") {
        errorMsg.textContent = "Password cannot be empty.";
        return;
    }
    
    return
    errorMsg.textContent = "";
    alert(`Login successful!\nEmail: ${emailField.value}\nPassword: ${passwordField.value}`);
});