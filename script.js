// Get form elements
var email = document.getElementById("email");
var password = document.getElementById("password");
var message = document.getElementById("message");
var PhoneNumber = document.getElementById("PhoneNumber");
// Get error display elements
var emailError = document.getElementById("emailError");
var passwordError = document.getElementById("passwordError");
var messageError = document.getElementById("messageError");
var phoneError = document.getElementById("phoneError");

function input() {
    // Validate email
    if (email.value === "") {
        emailError.innerText = "Email is required";
    } else if (!email.value.includes("@")) {
        emailError.innerText = "Please enter a valid email address";
    } else {
        emailError.innerText = "";
    }
    // Validate password
    if (password.value === "") {
        passwordError.innerText = "Password is required";
    } else if (password.value.length < 8) {
        passwordError.innerText = "Password must be at least 8 characters";
    } else {
        passwordError.innerText = "";
    }
    // Validate message
    if (message.value === "") {
        messageError.innerText = "Message is required";
    } else if (message.value.length < 10) {
        messageError.innerText = "Message must be at least 10 characters";
    } else {
        messageError.innerText = "";
    }
    // Validate phone number
    if (PhoneNumber.value === "") {
        phoneError.innerText = "Phone number is required";
    } else if (!/^\d{11}$/.test(PhoneNumber.value)) {
        phoneError.innerText = "Please enter a valid 11-digit phone number";
    } else {
        phoneError.innerText = "";
    }
}